// 팝업과 content script가 같이 쓰는 캐릭터 목록
// 캐릭터를 늘릴 때는 이미지 두 장과 여기 한 항목을 추가하고 팝업 폰트를 다시 만든다 (popup/style.css)
// plotImage는 zeta 대화 목록에서 캐릭터를 찾을 때 쓰는 이미지 주소 (? 뒤는 뺀다)
// 플롯 이름은 캐릭터 이름과 다를 수 있어서 이미지로 찾는다 (이브의 플롯 이름은 Escape from Seoul)
// plotPage는 캐릭터를 만나러 가는 플롯 페이지 주소
export const CHARACTERS = [
  {
    id: "eve",
    name: "이브",
    idleImage: "/assets/characters/eve/idle.webp",
    surprisedImage: "/assets/characters/eve/surprised.webp",
    plotImage:
      "https://image.zeta-ai.io/plot-cover-image/b7b75d52-7dc9-445a-9b63-df33d9508c84/202f664d-b1c1-4b93-8dbd-d75346c4f416.png",
    plotPage:
      "https://zeta-ai.io/ko/plots/b7b75d52-7dc9-445a-9b63-df33d9508c84/profile",
  },
  {
    id: "hayes",
    name: "헤이즈",
    idleImage: "/assets/characters/hayes/idle.webp",
    surprisedImage: "/assets/characters/hayes/surprised.webp",
    plotImage:
      "https://image.zeta-ai.io/profile-image/6703c52d-7ecd-440a-96ef-c2af0da28116/a611e68f-8f42-440b-8cee-c27b4472288d.jpeg",
    plotPage:
      "https://zeta-ai.io/ko/plots/6703c52d-7ecd-440a-96ef-c2af0da28116/profile",
  },
  {
    id: "leegyeom",
    name: "이 겸",
    idleImage: "/assets/characters/leegyeom/idle.webp",
    surprisedImage: "/assets/characters/leegyeom/surprised.webp",
    plotImage:
      "https://image.zeta-ai.io/profile-image-generation/4c3d731b-dcf7-4322-bb12-7659dbf531f4/ed61213d-ccd1-4402-aab6-0e2e946d2d54.jpeg",
    plotPage:
      "https://zeta-ai.io/ko/plots/b1c38ed4-1413-4f53-801a-820ed722a4ed/profile",
  },
] as const; // 경로를 string이 아닌 글자 그대로의 타입으로 남겨서, 없는 이미지를 적으면 getURL에서 타입 에러가 나게 한다

export type Character = (typeof CHARACTERS)[number];
