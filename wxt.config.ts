import { defineConfig } from "wxt";

// 설정 항목: https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  manifest: {
    // 크롬 확장 프로그램 목록에 보이는 이름
    name: "zeta 브라우저 펫",
    // 크롬 웹스토어와 확장 프로그램 관리 화면에 보이는 설명
    description: "브라우저 화면 위에서 함께 지내는 zeta 펫",
    // chrome.storage 사용 권한 (펫 위치, 고른 캐릭터, 대화방 주소, 펫 표시 여부 저장용). scripting은 이미 열려 있던 탭에 펫 스크립트를 넣을 때 쓴다
    permissions: ["storage", "scripting"],
    // scripting으로 스크립트를 넣으려면 content script의 matches와 별도로 사이트 접근 권한이 있어야 한다
    host_permissions: ["<all_urls>"],
    web_accessible_resources: [
      {
        // 웹페이지 안에 띄우는 이미지라 공개해야 보인다. *는 하위 폴더까지 포함해서 캐릭터를 추가해도 고칠 필요가 없다
        resources: ["assets/characters/*"],
        matches: ["<all_urls>"],
      },
    ],
  },
});
