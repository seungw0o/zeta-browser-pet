import type { ContentScriptContext } from "#imports";

// 확장 프로그램을 다시 로드하면 예전 스크립트는 저장소와 이미 끊겨 있어서 unwatch를 부르면 오류가 난다
// 그때는 runtime.id가 사라지므로, 아직 연결돼 있을 때만 멈춘다
export const unwatchOnInvalidated = (
  ctx: ContentScriptContext,
  unwatch: () => void,
) => {
  ctx.onInvalidated(() => {
    if (browser.runtime?.id) unwatch();
  });
};
