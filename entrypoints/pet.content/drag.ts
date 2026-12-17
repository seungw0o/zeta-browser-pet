import { placeAt } from "./position";

const DRAG_THRESHOLD_PX = 4;
const TURN_THRESHOLD_PX = 3;

// 클릭과 드래그 시작, 방향, 끝을 알려주기만 한다. 그때 무엇을 할지는 부르는 쪽에서 정한다
export const enableDrag = (
  pet: HTMLElement,
  {
    onClick,
    onDragStart,
    onDragTurn,
    onDragEnd,
  }: {
    onClick: () => void;
    onDragStart: () => void;
    onDragTurn: (toRight: boolean) => void;
    onDragEnd: () => void;
  },
) => {
  let drag: {
    pointerId: number;
    offsetX: number;
    offsetY: number;
    startX: number; // 누른 지점의 좌표. 여기서 얼마나 움직였는지 잰다
    startY: number;
    moved: boolean; // 기준 거리보다 많이 움직였는지. 클릭과 드래그를 구분한다
    turnX: number; // 마지막으로 방향을 판단한 x좌표
  } | null = null;

  pet.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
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
      turnX: e.clientX,
    };
  });

  pet.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    if (!drag.moved) {
      const distance = Math.hypot(
        e.clientX - drag.startX,
        e.clientY - drag.startY,
      );
      if (distance < DRAG_THRESHOLD_PX) return; // 기준 거리보다 덜 움직였으면 아직 드래그로 보지 않는다
      drag.moved = true;
      onDragStart();
    }
    placeAt(pet, e.clientX - drag.offsetX, e.clientY - drag.offsetY);
    const stepX = e.clientX - drag.turnX;
    if (Math.abs(stepX) < TURN_THRESHOLD_PX) return; // 손이 조금 떨릴 때마다 기우는 방향이 바뀌지 않게 한다
    drag.turnX = e.clientX;
    onDragTurn(stepX > 0);
  });

  const endDrag = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    if (drag.moved) onDragEnd();
    else if (e.type === "pointerup") onClick(); // 드래그 없이 손을 뗐으면 클릭. 메뉴가 떠서 캡처만 풀린 경우(lostpointercapture)는 클릭으로 보지 않는다
    drag = null;
  };
  pet.addEventListener("pointerup", endDrag);
  pet.addEventListener("lostpointercapture", endDrag);
};
