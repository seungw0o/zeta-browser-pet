export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    console.log("[zeta] pet content script 실행");
  },
});
