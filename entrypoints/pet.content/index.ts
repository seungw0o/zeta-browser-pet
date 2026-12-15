import "./style.css";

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
        pet.src = browser.runtime.getURL("/assets/eve-idle.webp");
        pet.alt = "이브";
        pet.draggable = false; // 이미지를 끌때 생기는 고스트 이미지 해제
        container.append(pet);

        let drag: {
          pointerId: number;
          offsetX: number;
          offsetY: number;
        } | null = null;

        pet.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return; // 마우스 왼쪽 버튼이 아니면 return
          e.preventDefault(); // 글자 끌림 이벤트가 발생하지 않도록
          pet.setPointerCapture(e.pointerId); // 커서가 pet을 벗어나도 pet이 이벤트를 계속 받도록
          const rect = pet.getBoundingClientRect();
          drag = {
            pointerId: e.pointerId,
            offsetX: e.clientX - rect.left, // 펫 왼쪽 위 모서리에서 잡은 지점까지의 거리. 끄는 동안 잡은 지점이 커서 밑에 계속 있게 한다
            offsetY: e.clientY - rect.top,
          };
        });

        pet.addEventListener("pointermove", (e) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          pet.style.left = `${e.clientX - drag.offsetX}px`;
          pet.style.top = `${e.clientY - drag.offsetY}px`;
          pet.style.right = "auto";
        });

        const endDrag = (e: PointerEvent) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          drag = null;
        };
        pet.addEventListener("pointerup", endDrag);
        pet.addEventListener("pointercancel", endDrag);
      },
    });
    ui.mount();
  },
});
