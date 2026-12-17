import { isOpenedWithHash } from "./opened-with-hash";

// 팝업 버튼을 눌러서 연 탭인지 알려주는 표시. 주소 뒤 해시로 content script에 전달한다
const SYNC_HASH = "#zeta-pet-sync";

export const openRoomList = () =>
  browser.tabs.create({ url: "https://zeta-ai.io/ko/rooms" + SYNC_HASH });

export const isSyncRequested = () => isOpenedWithHash(SYNC_HASH);
