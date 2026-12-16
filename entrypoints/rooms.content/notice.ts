import type { ContentScriptContext } from "#imports";

const NOTICE_MS = 8000;

export const createNotice = async (ctx: ContentScriptContext) => {
  const notice = document.createElement("div");
  notice.className = "notice";
  notice.setAttribute("role", "status");

  const ui = await createShadowRootUi(ctx, {
    name: "zeta-sync-notice",
    position: "inline",
    anchor: "body",
    onMount: (container) => container.append(notice),
  });
  ui.mount(); // 비어 있는 채로 먼저 붙인다. 스크린 리더는 이미 있는 영역의 변화만 읽는다

  let removeTimer: number | undefined;

  return (title: string, detail: string) => {
    const titleLine = document.createElement("p");
    titleLine.className = "notice-title";
    titleLine.textContent = title;
    const detailLine = document.createElement("p");
    detailLine.className = "notice-detail";
    detailLine.textContent = detail;
    notice.replaceChildren(titleLine, detailLine);
    clearTimeout(removeTimer); // 읽는 중 안내의 타이머가 남아 있으면 결과가 8초를 다 채우지 못하고 사라진다
    removeTimer = ctx.setTimeout(ui.remove, NOTICE_MS);
  };
};
