import { defineConfig } from "wxt";

// 설정 항목: https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: {
    // 크롬 확장 프로그램 목록과 툴바에 보이는 이름
    name: "zeta 브라우저 펫",
    // 크롬 웹스토어와 확장 프로그램 관리 화면에 보이는 설명
    description: "브라우저 화면 위에서 함께 지내는 zeta 펫",
    // chrome.storage 사용 권한 (펫 상태 저장용). 사이트 접근은 펫 content script의 matches(<all_urls>)로 받음
    permissions: ["storage"],
    web_accessible_resources: [
      {
        resources: ["assets/eve-idle.webp", "assets/eve-surprised.webp"],
        matches: ["<all_urls>"],
      },
    ],
  },
});
