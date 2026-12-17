import { type ContentScriptContext, storage } from "#imports";

const petVisible = storage.defineItem<boolean>("local:petVisible", {
  fallback: true,
});

export const loadPetVisible = () => petVisible.getValue();

export const savePetVisible = (visible: boolean) =>
  petVisible.setValue(visible);

export const followPetVisible = (
  ctx: ContentScriptContext,
  onChange: (visible: boolean) => void,
) => {
  const unwatch = petVisible.watch(onChange);
  ctx.onInvalidated(unwatch);
};
