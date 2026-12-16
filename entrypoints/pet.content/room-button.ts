import type { ContentScriptContext } from "#imports";
import { openSelectedRoom } from "@/utils/room-open-request";

export const createRoomButton = (
  ctx: ContentScriptContext,
  shadowHost: HTMLElement,
) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "room-button";
  button.textContent = "대화하러 가기";
  button.hidden = true;

  button.addEventListener("click", () => {
    openSelectedRoom();
    button.hidden = true;
  });

  // 펫이나 버튼을 누르면 target이 shadow host로 온다. 페이지가 이벤트를 중간에 멈춰도 받을 수 있게 capture로 듣는다
  ctx.addEventListener(
    window,
    "pointerdown",
    (e) => {
      if (e.target !== shadowHost) button.hidden = true;
    },
    { capture: true },
  );

  return button;
};
