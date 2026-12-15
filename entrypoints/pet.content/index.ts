import "./style.css";
import { enableDrag } from "./drag";
import { createFace } from "./face";
import { keepInWindow } from "./position";

export default defineContentScript({
  matches: ["<all_urls>"],
  cssInjectionMode: "ui",
  async main(ctx) {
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

        enableDrag(pet, {
          onClick: face.showSurprised,
          onDragStart: face.showIdle, // 드래그 할때에는 펫을 기본 상태로 변경
        });
        keepInWindow(ctx, pet);
      },
    });
    ui.mount();
  },
});
