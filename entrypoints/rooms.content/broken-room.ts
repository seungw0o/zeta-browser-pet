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
    // 모델 선택 버튼은 열린 방에는 1.5초 안에 생기고, 없는 방에는 15초를 기다려도 생기지 않았다 (2026-12-16 확인)
    const isOpen = document.querySelector('[data-testid="chat-header-model"]');
    if (!isOpen && location.pathname === roomPath) return;
    observer.disconnect();
    clearTimeout(noticeTimer);
    removeNotice();
  };
  const observer = new MutationObserver(check);
  observer.observe(document.body, { childList: true, subtree: true });
  check();
};
