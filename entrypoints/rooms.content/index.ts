import "./style.css";
import { CHARACTERS } from "@/utils/characters";
import { takeSyncRequest } from "@/utils/room-sync-request";
import { saveSyncedRooms } from "@/utils/synced-rooms";
import { createNotice } from "./notice";
import { findCharacterRooms, waitForRooms } from "./read-rooms";

export default defineContentScript({
  matches: ["https://zeta-ai.io/ko/rooms"],
  cssInjectionMode: "ui",
  async main(ctx) {
    if (!takeSyncRequest()) return;

    const showNotice = await createNotice(ctx);
    showNotice("대화 목록을 읽고 있어요", "잠시만 기다려 주세요");
    const rooms = await waitForRooms(ctx);
    if (!rooms) {
      showNotice("대화 목록을 읽지 못했어요", "팝업에서 다시 시도해 주세요");
      return; // 저장하면 전에 찾아 둔 대화방이 지워져서 그대로 둔다
    }

    const found = findCharacterRooms(rooms);
    // zeta는 목록 요청이 실패해도 빈 목록 문구를 보여 줘서, 빈 목록만 보고 옛 기록을 지우지 않는다
    if (rooms.length > 0) await saveSyncedRooms(found);
    const names = CHARACTERS.filter(({ id }) => found[id]).map(
      ({ name }) => name,
    );
    if (names.length > 0) {
      showNotice(
        `데려올 수 있는 캐릭터: ${names.join(", ")}`,
        `확인한 대화방 ${rooms.length}개`,
      );
    } else {
      const allNames = CHARACTERS.map(({ name }) => name).join(", ");
      showNotice(
        "나눈 대화를 찾지 못했어요",
        `${allNames} 중 한 명과 대화를 나눠보세요. 이미 대화했다면 다시 시도해 주세요.`,
      );
    }
  },
});
