import "./style.css";
import { CHARACTERS } from "@/utils/characters";
import { findOpenedCharacter } from "@/utils/room-open-request";
import { isSyncRequested } from "@/utils/room-sync-request";
import { addSyncedRooms } from "@/utils/synced-rooms";
import { noticeBrokenRoom } from "./broken-room";
import { createNotice } from "./notice";
import { findCharacterRooms, waitForRooms } from "./read-rooms";

export default defineContentScript({
  matches: ["https://zeta-ai.io/ko/rooms", "https://zeta-ai.io/ko/rooms/*"],
  cssInjectionMode: "ui",
  async main(ctx) {
    const character = findOpenedCharacter();
    if (character) return noticeBrokenRoom(ctx, character);

    if (!isSyncRequested()) return;

    const { showNotice } = await createNotice(ctx);
    showNotice("대화 목록을 읽고 있어요", "잠시만 기다려 주세요");
    const rooms = await waitForRooms(ctx);
    if (!rooms) {
      showNotice("대화 목록을 읽지 못했어요", "팝업에서 다시 시도해 주세요");
      return;
    }

    const found = findCharacterRooms(rooms);
    const names = CHARACTERS.filter(({ id }) => found[id]).map(
      ({ name }) => name,
    );
    if (names.length > 0) {
      await addSyncedRooms(found);
      showNotice(
        `데려올 수 있는 캐릭터: ${names.join(", ")}`,
        `팝업에서 골라보세요 (확인한 대화방 ${rooms.length}개)`,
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
