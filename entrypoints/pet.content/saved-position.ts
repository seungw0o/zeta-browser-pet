import { storage, type ContentScriptContext } from "#imports";
import { unwatchOnInvalidated } from "@/utils/unwatch-on-invalidated";
import { placeAt } from "./position";

const savedPosition = storage.defineItem<{ x: number; y: number } | null>(
  "local:petPosition",
  { fallback: null },
);

export const loadPosition = () => savedPosition.getValue();

// 드래그가 끝났을 때만 저장한다. 창이 작아져서 밀려난 위치까지 저장하면 원래 자리를 잃어버린다
export const savePosition = (pet: HTMLElement) => {
  const { left, top } = pet.getBoundingClientRect();
  return savedPosition.setValue({ x: left, y: top });
};

export const followSavedPosition = (
  ctx: ContentScriptContext,
  pet: HTMLElement,
) => {
  // 다른 탭에서 옮긴 위치를 따라간다. 여기서 다시 저장하면 작은 창에서 잘린 위치가 원래 위치를 덮어쓰니 옮기기만 한다
  const unwatch = savedPosition.watch((position) => {
    if (position) placeAt(pet, position.x, position.y);
  });
  unwatchOnInvalidated(ctx, unwatch);
};
