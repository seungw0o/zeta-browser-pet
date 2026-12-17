import { storage } from "#imports";
import type { Character } from "./characters";

// 캐릭터 id -> 대화방 주소. 대화 내용은 저장하지 않고 id와 주소만 남긴다
const syncedRooms = storage.defineItem<
  Partial<Record<Character["id"], string>>
>("local:syncedRooms", { fallback: {} });

export const loadSyncedRooms = () => syncedRooms.getValue();

// 대화방을 지워도 한 번 찾은 캐릭터는 남아야 해서 덮어쓰지 않고 합친다. 같은 캐릭터는 새로 찾은 주소를 쓴다
export const addSyncedRooms = async (
  found: Partial<Record<Character["id"], string>>,
) => syncedRooms.setValue({ ...(await loadSyncedRooms()), ...found });
