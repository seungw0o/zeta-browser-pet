import type { ContentScriptContext } from "#imports";
import type { Character } from "@/utils/characters";
import { createNotice } from "./notice";

const GIVE_UP_MS = 5000;

export const noticeBrokenRoom = async (
  ctx: ContentScriptContext,
  character: Character,
) => {
  const roomPath = location.pathname;
  const { showNotice, removeNotice } = await createNotice(ctx);
  const noticeTimer = ctx.setTimeout(() => {
    showNotice(
      "대화방을 열지 못했어요",
      "잠시 후 다시 시도하거나 플롯 페이지로 가보세요",
      {
        text: `${character.name} 플롯 페이지로 가기`,
        href: character.plotPage,
      },
    );
  }, GIVE_UP_MS);

  // 방이 늦게 열리거나 사용자가 이 방을 떠나면 안내가 필요 없다
  const check = () => {
    // 방 제목은 열린 방에서만 글자가 들어간다. 없는 방에도 요소는 있지만 비어 있다 (2026-12-17 확인)
    // 모델 선택 버튼은 로그인하지 않으면 생기지 않아서 기준으로 쓰지 않는다
    const title = document.querySelector('[data-testid="chat-header-profile"]');
    const isOpen = title?.textContent?.trim();
    if (!isOpen && location.pathname === roomPath) return;
    observer.disconnect();
    clearTimeout(noticeTimer);
    removeNotice();
  };
  const observer = new MutationObserver(check);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true, // 제목 요소는 먼저 생기고 글자만 나중에 들어갈 수 있다
  });
  check();
};
