import { type ContentScriptContext, storage } from "#imports";
import { type Character, CHARACTERS } from "./characters";
import { loadSyncedRooms } from "./synced-rooms";
import { unwatchOnInvalidated } from "./unwatch-on-invalidated";

// 이미지 경로까지 저장하면 나중에 경로가 바뀌었을 때 옛날 경로가 남아서 id만 저장한다
const selectedId = storage.defineItem<Character["id"] | null>(
  "local:selectedCharacter",
  { fallback: null },
);

// 저장돼 있어도 잠긴 캐릭터(대화방을 찾은 적 없음)나 목록에서 빠진 캐릭터는 안 고른 것으로 친다. 팝업과 펫이 같이 쓰게 여기서만 정한다
export const loadSelectedCharacter = async (): Promise<Character | null> => {
  const id = await selectedId.getValue();
  const rooms = await loadSyncedRooms();
  return (
    CHARACTERS.find(
      (character) => character.id === id && rooms[character.id],
    ) ?? null
  );
};

export const saveCharacter = (character: Character) =>
  selectedId.setValue(character.id);

export const followCharacter = (
  ctx: ContentScriptContext,
  onChange: (character: Character | null) => void,
) => {
  // 팝업은 탭마다 따로 알려주지 않고 저장만 한다. 열려 있는 탭들이 저장된 값을 지켜보다가 각자 바꾼다
  const unwatch = selectedId.watch(async () =>
    onChange(await loadSelectedCharacter()),
  );
  unwatchOnInvalidated(ctx, unwatch);
};
