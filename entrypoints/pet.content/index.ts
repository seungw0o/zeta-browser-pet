import "./style.css";
import { enableDrag } from "./drag";
import { createFace } from "./face";
import { keepInWindow, placeAt } from "./position";
import {
  followSavedPosition,
  loadPosition,
  savePosition,
} from "./saved-position";

export default defineContentScript({
  matches: ["<all_urls>"],
  cssInjectionMode: "ui",
  async main(ctx) {
    const savedPosition = await loadPosition(); // 펫을 띄운 뒤에 불러오면 기본 자리에 보였다가 옮겨 가서 먼저 불러온다
    const ui = await createShadowRootUi(ctx, {
      name: "zeta-pet",
      position: "inline",
      anchor: "body",
      onMount(container) {
        const pet = document.createElement("img");
        pet.className = "pet";
        pet.alt = "펫";
        pet.draggable = false; // 이미지를 끌때 생기는 고스트 이미지 해제

        const face = createFace(ctx, pet);
        face.showIdle();
        container.append(pet);
        if (savedPosition) placeAt(pet, savedPosition.x, savedPosition.y);

        enableDrag(pet, {
          onClick: face.showSurprised,
          onDragStart: face.showIdle, // 드래그 할때에는 펫을 기본 상태로 변경
          onDragEnd: () => savePosition(pet),
        });
        keepInWindow(ctx, pet);
        followSavedPosition(ctx, pet);
      },
    });
    ui.mount();
  },
});
