import type { ContentScriptContext } from "#imports";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max)); // 값을 min~max 범위로 자른다. 창이 펫보다 작으면 max가 음수라 min(0)에 붙인다

export const placeAt = (pet: HTMLElement, x: number, y: number) => {
  // 펫 위치는 여기서만 바꾼다. 화면 밖으로 나가지 않게 잘라서 넣는다
  const { width, height } = pet.getBoundingClientRect();
  pet.style.left = `${clamp(x, 0, window.innerWidth - width)}px`;
  pet.style.top = `${clamp(y, 0, window.innerHeight - height)}px`;
  pet.style.right = "auto";
};

export const keepInWindow = (ctx: ContentScriptContext, pet: HTMLElement) => {
  ctx.addEventListener(window, "resize", () => {
    // 창이 줄면 펫을 다시 화면 안으로 넣는다. window 리스너는 펫이 사라져도 남아서, ctx로 달아 content script가 정리될 때 같이 없앤다
    if (!pet.style.left) return; // 아직 옮기지 않은 펫은 CSS로 오른쪽 위에 붙어 있어서 옮길 필요가 없다
    const rect = pet.getBoundingClientRect();
    placeAt(pet, rect.left, rect.top);
  });
};
