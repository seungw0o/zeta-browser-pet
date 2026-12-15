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
        pet.alt = "펫";
        pet.draggable = false; // 이미지를 끌때 생기는 고스트 이미지 해제
        container.append(pet);

        const clamp = (value: number, min: number, max: number) =>
          Math.min(Math.max(value, min), Math.max(min, max)); // 값을 min~max 범위로 자른다. 창이 펫보다 작으면 max가 음수라 min(0)에 붙인다

        const placeAt = (x: number, y: number) => {
          // 펫 위치는 여기서만 바꾼다. 화면 밖으로 나가지 않게 잘라서 넣는다
          const { width, height } = pet.getBoundingClientRect();
          pet.style.left = `${clamp(x, 0, window.innerWidth - width)}px`;
          pet.style.top = `${clamp(y, 0, window.innerHeight - height)}px`;
          pet.style.right = "auto";
        };

        let drag: {
          pointerId: number;
          offsetX: number;
          offsetY: number;
        } | null = null;

        pet.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return; // 마우스 왼쪽 버튼이 아니면 return
          e.preventDefault(); // 글자 선택 이벤트가 발생하지 않도록
          pet.setPointerCapture(e.pointerId); // 커서가 펫을 벗어나도 펫이 이벤트를 계속 받도록
          const rect = pet.getBoundingClientRect();
          drag = {
            pointerId: e.pointerId,
            offsetX: e.clientX - rect.left, // 펫 왼쪽 위 모서리에서 잡은 지점까지의 거리. 끄는 동안 잡은 지점이 커서 밑에 계속 있게 한다
            offsetY: e.clientY - rect.top,
          };
        });

        pet.addEventListener("pointermove", (e) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          placeAt(e.clientX - drag.offsetX, e.clientY - drag.offsetY);
        });

        const endDrag = (e: PointerEvent) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          drag = null;
        };
        pet.addEventListener("pointerup", endDrag);
        pet.addEventListener("pointercancel", endDrag);
        ctx.addEventListener(window, "resize", () => {
          // 창이 줄면 펫을 다시 화면 안으로 넣는다. window 리스너는 펫이 사라져도 남아서 ctx로 달아 확장이 꺼질 때 같이 떼지게 한다
          if (!pet.style.left) return; // 드래그를 하지 않았다면, 기본 위치에 있기 때문에 별도의 처리가 필요하지 않다
          const rect = pet.getBoundingClientRect();
          placeAt(rect.left, rect.top);
        });
      },
    });
    ui.mount();
  },
});
