import { type ContentScriptContext, storage } from "#imports";
import { type Character, CHARACTERS } from "./characters";

// 이미지 경로까지 저장하면 나중에 경로가 바뀌었을 때 옛날 경로가 남아서 id만 저장한다
const selectedId = storage.defineItem<Character["id"]>(
  "local:selectedCharacter",
  { fallback: "eve" },
);

// 저장된 캐릭터가 나중에 목록에서 빠져도 펫이 사라지지 않게 첫 번째 캐릭터(이브)를 쓴다
const findCharacter = (id: Character["id"]): Character =>
  CHARACTERS.find((character) => character.id === id) ?? CHARACTERS[0];

export const loadCharacter = async () =>
  findCharacter(await selectedId.getValue());

export const saveCharacter = (character: Character) =>
  selectedId.setValue(character.id);

export const followCharacter = (
  ctx: ContentScriptContext,
  onChange: (character: Character) => void,
) => {
  // 팝업은 탭마다 따로 알려주지 않고 저장만 한다. 열려 있는 탭들이 저장된 값을 지켜보다가 각자 바꾼다
  const unwatch = selectedId.watch((id) => onChange(findCharacter(id)));
  ctx.onInvalidated(unwatch);
};
