// 팝업과 content script가 같이 쓰는 목록. 캐릭터를 늘릴 때 이미지 두 장과 여기 한 항목만 추가하면 되게 한곳에 모은다
export const CHARACTERS = [
  {
    id: "eve",
    name: "이브",
    idleImage: "/assets/characters/eve/idle.webp",
    surprisedImage: "/assets/characters/eve/surprised.webp",
  },
  {
    id: "hayes",
    name: "헤이즈",
    idleImage: "/assets/characters/hayes/idle.webp",
    surprisedImage: "/assets/characters/hayes/surprised.webp",
  },
  {
    id: "leegyeom",
    name: "이 겸",
    idleImage: "/assets/characters/leegyeom/idle.webp",
    surprisedImage: "/assets/characters/leegyeom/surprised.webp",
  },
] as const; // 경로를 string이 아닌 글자 그대로의 타입으로 남겨서, 없는 이미지를 적으면 getURL에서 타입 에러가 나게 한다

export type Character = (typeof CHARACTERS)[number];
