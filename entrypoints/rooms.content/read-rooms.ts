import type { ContentScriptContext } from "#imports";
import { type Character, CHARACTERS } from "@/utils/characters";

const SETTLE_MS = 500;
const GIVE_UP_MS = 15000;

// 행에는 채팅 미리보기가 들어 있어서 글자는 읽지 않고 링크와 이미지만 쓴다
const readRooms = () => {
  const rows = [
    ...document.querySelectorAll<HTMLAnchorElement>(
      'a[testid^="room-list-item"]',
    ),
  ];
  if (rows.length > 0) return rows;
  if (document.body.innerText.includes("아직 대화한 플롯이 없어요")) {
    return [];
  }
  return null; // 아직 그려지지 않았다
};

// zeta는 로그인 여부가 정해지기 전에 빈 목록 문구를 잠깐 보여 주고, 긴 목록은 나눠서 그린다. 그래서 처음 본 모습은 믿지 않고 화면이 잠잠해진 뒤에 다시 읽는다
export const waitForRooms = (ctx: ContentScriptContext) =>
  new Promise<HTMLAnchorElement[] | null>((resolve) => {
    let settleTimer: number | undefined;

    const finish = () => {
      observer.disconnect();
      clearTimeout(settleTimer);
      clearTimeout(giveUpTimer);
      resolve(readRooms());
    };
    const check = () => {
      clearTimeout(settleTimer);
      if (readRooms()) settleTimer = ctx.setTimeout(finish, SETTLE_MS);
    };

    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    const giveUpTimer = ctx.setTimeout(finish, GIVE_UP_MS);
    check();
  });

export const findCharacterRooms = (rooms: HTMLAnchorElement[]) => {
  const found: Partial<Record<Character["id"], string>> = {};
  for (const character of CHARACTERS) {
    // 같은 캐릭터와 대화방이 여러 개면 목록에서 가장 위에 있는 방을 쓴다. 보통 최근에 대화한 방이 위에 온다
    const room = rooms.find(
      (row) =>
        row.querySelector("img")?.src.split("?")[0] === character.plotImage,
    );
    if (room) found[character.id] = room.href;
  }
  return found;
};
