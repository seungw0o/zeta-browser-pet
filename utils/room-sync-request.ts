// 팝업 버튼을 눌러서 연 탭인지 알려주는 표시. 주소 뒤 해시로 content script에 전달한다
const SYNC_HASH = "#zeta-pet-sync";

export const openRoomList = () =>
  browser.tabs.create({ url: "https://zeta-ai.io/ko/rooms" + SYNC_HASH });

export const takeSyncRequest = () => {
  if (location.hash !== SYNC_HASH) return false;
  // 해시를 지워 두어야 새로고침할 때 또 동기화하지 않는다. zeta 라우터가 history.state에 자기 데이터를 두므로 그대로 넘겨준다
  history.replaceState(history.state, "", location.pathname);
  return true;
};
