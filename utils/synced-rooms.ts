import { storage } from "#imports";
import type { Character } from "./characters";

// 캐릭터 id -> 대화방 주소. 대화 내용은 저장하지 않고 id와 주소만 남긴다
const syncedRooms = storage.defineItem<
  Partial<Record<Character["id"], string>>
>("local:syncedRooms", { fallback: {} });

export const saveSyncedRooms = (
  rooms: Partial<Record<Character["id"], string>>,
) => syncedRooms.setValue(rooms);
