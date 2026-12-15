import type { ContentScriptContext } from "#imports";

const SURPRISED_MS = 1500;

export const createFace = (
  ctx: ContentScriptContext,
  pet: HTMLImageElement,
) => {
  const idleSrc = browser.runtime.getURL("/assets/eve-idle.webp");
  const surprisedSrc = browser.runtime.getURL("/assets/eve-surprised.webp");
  let surprisedTimer: number | undefined;

  const showIdle = () => {
    clearTimeout(surprisedTimer);
    pet.src = idleSrc;
  };

  const showSurprised = () => {
    clearTimeout(surprisedTimer); // 연속으로 클릭해도 마지막 클릭부터 다시 세도록 이전 타이머를 지운다
    pet.src = surprisedSrc;
    surprisedTimer = ctx.setTimeout(showIdle, SURPRISED_MS);
  };

  return { showIdle, showSurprised };
};
