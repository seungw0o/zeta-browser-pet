import "./style.css";

const DRAG_THRESHOLD_PX = 4;
const SURPRISED_MS = 1500;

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
        const idleSrc = browser.runtime.getURL("/assets/eve-idle.webp");
        const surprisedSrc = browser.runtime.getURL(
          "/assets/eve-surprised.webp",
        );
        pet.className = "pet";
        pet.alt = "펫";
        pet.draggable = false; // 이미지를 끌때 생기는 고스트 이미지 해제
        pet.src = idleSrc;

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

        let surprisedTimer: number | undefined;

        const showIdle = () => {
          // 기본 상태 이미지를 펫의 src로 설정
          clearTimeout(surprisedTimer);
          pet.src = idleSrc;
        };

        const showSurprised = () => {
          // 놀란 표정 이미지를 펫의 src로 설정
          clearTimeout(surprisedTimer);
          pet.src = surprisedSrc;
          surprisedTimer = ctx.setTimeout(showIdle, SURPRISED_MS);
        };

        let drag: {
          pointerId: number;
          offsetX: number;
          offsetY: number;
          startX: number; // 누른 지점의 좌표. 여기서 얼마나 움직였는지 잰다
          startY: number; // 누른 지점의 좌표. 여기서 얼마나 움직였는지 잰다
          moved: boolean; // drag 상태인지를 판별하기 위한 변수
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
            startX: e.clientX,
            startY: e.clientY,
            moved: false,
          };
        });

        pet.addEventListener("pointermove", (e) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          if (!drag.moved) {
            const distance = Math.hypot(
              // 커서가 움직인 거리를 계산
              e.clientX - drag.startX,
              e.clientY - drag.startY,
            );
            if (distance < DRAG_THRESHOLD_PX) return; // 기준 거리보다 덜 움직였으면 아직 드래그로 보지 않는다
            drag.moved = true;
            showIdle(); // 드래그 할때에는 펫을 기본 상태로 변경
          }
          placeAt(e.clientX - drag.offsetX, e.clientY - drag.offsetY);
        });

        const endDrag = (e: PointerEvent) => {
          if (!drag || e.pointerId !== drag.pointerId) return;
          if (e.type === "pointerup" && !drag.moved) showSurprised(); // 드래그 없이 손을 뗐으면 클릭. pointercancel은 브라우저가 끊은 거라 제외한다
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
