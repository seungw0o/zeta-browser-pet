import { takeSyncRequest } from "@/utils/room-sync-request";
import { saveSyncedRooms } from "@/utils/synced-rooms";
import { findCharacterRooms, waitForRooms } from "./read-rooms";

export default defineContentScript({
  matches: ["https://zeta-ai.io/ko/rooms"],
  async main(ctx) {
    if (!takeSyncRequest()) return;

    const rooms = await waitForRooms(ctx);
    if (!rooms) return; // 저장하면 전에 찾아 둔 대화방이 지워져서 그대로 둔다

    const found = findCharacterRooms(rooms);
    // zeta는 목록 요청이 실패해도 빈 목록 문구를 보여 줘서, 빈 목록만 보고 옛 기록을 지우지 않는다
    if (rooms.length > 0) await saveSyncedRooms(found);
  },
});
