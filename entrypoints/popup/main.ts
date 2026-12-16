import { type Character, CHARACTERS } from "@/utils/characters";
import { openRoomList } from "@/utils/room-sync-request";
import { loadCharacter, saveCharacter } from "@/utils/selected-character";

const createCard = (character: Character, selected: boolean) => {
  const card = document.createElement("label");
  card.className = "card";

  // 하나만 선택되는 것과 방향키로 옮기는 것을 브라우저가 해줘서 버튼 대신 radio를 쓴다
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "character";
  radio.checked = selected;
  radio.addEventListener("change", () => saveCharacter(character));

  const image = document.createElement("img");
  image.src = character.idleImage;
  image.alt = ""; // 바로 아래에 이름이 있어서, 스크린 리더가 두 번 읽지 않게 비워 둔다

  card.append(radio, image, character.name);
  return card;
};

const selected = await loadCharacter();
document
  .querySelector("#characters")
  ?.append(
    ...CHARACTERS.map((character) =>
      createCard(character, character.id === selected?.id),
    ),
  );

document.querySelector("#sync")?.addEventListener("click", openRoomList);
