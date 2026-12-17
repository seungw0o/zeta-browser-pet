import type { ContentScriptContext } from "#imports";
import type { Character } from "@/utils/characters";

const SURPRISED_MS = 1500;

export const createFace = (
  ctx: ContentScriptContext,
  pet: HTMLImageElement,
) => {
  let character: Character; // 처음엔 비어 있다. index.ts에서 펫을 띄운 바로 다음 줄에 changeCharacter로 채운다
  let surprisedTimer: number | undefined;

  const showIdle = () => {
    clearTimeout(surprisedTimer);
    pet.src = browser.runtime.getURL(character.idleImage);
  };

  const showSurprised = () => {
    clearTimeout(surprisedTimer); // 연속으로 클릭해도 마지막 클릭부터 다시 세도록 이전 타이머를 지운다
    pet.src = browser.runtime.getURL(character.surprisedImage);
    surprisedTimer = ctx.setTimeout(showIdle, SURPRISED_MS);
  };

  const changeCharacter = (next: Character) => {
    character = next;
    pet.alt = next.name;
    showIdle(); // 놀란 표정 중에 바뀌어도 타이머를 지우고 새 캐릭터의 기본 표정부터 보여준다
  };

  return { showIdle, showSurprised, changeCharacter };
};
