const injectPet = async () => {
  const tabs = await browser.tabs.query({});
  for (const { id } of tabs) {
    if (!id) continue;
    browser.scripting
      .executeScript({
        target: { tabId: id },
        files: ["/content-scripts/pet.js"],
      })
      .catch(() => {}); // chrome://나 웹스토어처럼 스크립트를 넣을 수 없는 탭은 건너뛴다
  }
};

export default defineBackground(() => {
  // 크롬은 설치하거나 다시 로드하기 전부터 열려 있던 탭에는 content script를 넣어 주지 않아서 직접 넣는다
  browser.runtime.onInstalled.addListener(injectPet);
});
