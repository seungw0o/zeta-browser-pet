import "./style.css";
import type { Character } from "@/utils/characters";
import { followPetVisible, loadPetVisible } from "@/utils/pet-visible";
import {
  followCharacter,
  loadSelectedCharacter,
} from "@/utils/selected-character";
import { enableDrag } from "./drag";
import { createFace } from "./face";
import { lean, squash, startSwing, stopSwing } from "./motion";
import { keepInWindow, placeAt } from "./position";
import { createRoomButton } from "./room-button";
import {
  followSavedPosition,
  loadPosition,
  savePosition,
} from "./saved-position";

export default defineContentScript({
  matches: ["<all_urls>"],
  cssInjectionMode: "ui",
  async main(ctx) {
    // 다른 폴더에서 불러온 확장 프로그램은 id가 달라서, 거기서 남긴 예전 펫은 WXT가 지우지 못한다. 새 펫을 만들기 전에 직접 지운다
    document.querySelectorAll("zeta-pet").forEach((oldPet) => oldPet.remove());
    const savedPosition = await loadPosition(); // 펫을 띄운 뒤에 불러오면 기본 자리에 보였다가 옮겨 가서 먼저 불러온다
    const ui = await createShadowRootUi(ctx, {
      name: "zeta-pet",
      position: "inline",
      anchor: "html",
      onMount(container, _shadow, shadowHost) {
        const pet = document.createElement("div");
        pet.className = "pet";
        // 상자 안쪽만 움직인다
        // 바깥 상자까지 움직이면 저장할 위치가 흔들리고 버튼도 따라 움직인다
        const petBody = document.createElement("div");
        petBody.className = "pet-body";
        const petImage = document.createElement("img");
        petImage.className = "pet-image";
        petImage.draggable = false; // 이미지를 끌 때 브라우저가 띄우는 반투명 복사본을 없앤다
        petBody.append(petImage);
        pet.append(petBody);

        const face = createFace(ctx, petImage);
        const roomButton = createRoomButton(ctx, shadowHost);
        container.append(pet, roomButton);
        if (savedPosition) placeAt(pet, savedPosition.x, savedPosition.y);

        enableDrag(pet, {
          onClick: () => {
            face.showSurprised();
            squash(petImage);
            roomButton.hidden = false;
          },
          onDragStart: () => {
            face.showIdle(); // 놀란 표정 중에 끌면 기본 표정으로 되돌린다
            roomButton.hidden = true;
            startSwing(petBody);
          },
          onDragTurn: (toRight) => lean(petBody, toRight),
          onDragEnd: () => {
            stopSwing(petBody);
            savePosition(pet);
          },
        });
        keepInWindow(ctx, pet);
        followSavedPosition(ctx, pet);

        const setVisible = (visible: boolean) => {
          // display: none이면 펫 크기가 0x0이 돼서, 숨긴 동안 창 크기나 위치가 바뀌면 엉뚱한 자리로 간다
          container.style.visibility = visible ? "" : "hidden";
          // 팝업에서 누른 클릭은 페이지의 pointerdown 리스너에 오지 않아서 여기서 닫는다
          if (!visible) roomButton.hidden = true;
        };
        return { ...face, setVisible }; // ui.mounted로 꺼내 쓴다
      },
    });

    // 고른 캐릭터가 생겼을 때 처음 띄운다. onMount의 이벤트가 두 번 등록되지 않게 한 번만 mount한다
    const showPet = async (character: Character | null) => {
      if (!character) return;
      // 꺼 둔 펫이 잠깐 보이지 않게 mount 전에 읽는다
      const visible = await loadPetVisible();
      // 로딩 중이던 탭에는 스크립트가 두 번 들어올 수 있다. 먼저 시작한 쪽이 뒤늦게 펫을 하나 더 띄우지 않게 한다
      if (ctx.isInvalid) return;
      if (!ui.mounted) ui.mount();
      ui.mounted?.changeCharacter(character);
      ui.mounted?.setVisible(visible);
    };
    followPetVisible(ctx, (visible) => ui.mounted?.setVisible(visible));
    followCharacter(ctx, showPet); // 불러오는 사이에 고른 것도 놓치지 않게 먼저 지켜본다
    showPet(await loadSelectedCharacter());
  },
});
