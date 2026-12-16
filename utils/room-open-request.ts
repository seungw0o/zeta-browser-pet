import { CHARACTERS } from "./characters";
import { isOpenedWithHash } from "./opened-with-hash";
import { loadSelectedCharacter } from "./selected-character";
import { loadSyncedRooms } from "./synced-rooms";

// 펫에서 연 대화방인지 알려주는 표시. 방이 열리지 않을 때 누구의 플롯 페이지로 안내할지 알 수 있게 뒤에 캐릭터 id를 붙인다
const OPEN_HASH = "#zeta-pet-room-";

export const openSelectedRoom = async () => {
  const character = await loadSelectedCharacter();
  if (!character) return;
  const rooms = await loadSyncedRooms();
  // noreferrer가 없으면 어느 사이트에서 펫을 눌렀는지 zeta에 전달된다
  window.open(
    `${rooms[character.id]}${OPEN_HASH}${character.id}`,
    "_blank",
    "noreferrer",
  );
};

export const findOpenedCharacter = () =>
  CHARACTERS.find(({ id }) => isOpenedWithHash(OPEN_HASH + id));
