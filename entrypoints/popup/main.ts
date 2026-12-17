import { type Character, CHARACTERS } from "@/utils/characters";
import { loadPetVisible, savePetVisible } from "@/utils/pet-visible";
import { openRoomList } from "@/utils/room-sync-request";
import {
  loadSelectedCharacter,
  saveCharacter,
} from "@/utils/selected-character";
import { loadSyncedRooms } from "@/utils/synced-rooms";

const createCard = (
  character: Character,
  selected: boolean,
  locked: boolean,
) => {
  const card = document.createElement("label");
  card.className = "card";

  // 하나만 선택되는 것과 방향키로 옮기는 것을 브라우저가 해줘서 버튼 대신 radio를 쓴다
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "character";
  radio.checked = selected;
  radio.disabled = locked; // 마우스, Tab, 방향키로 고르는 것을 브라우저가 한 번에 막아준다
  radio.addEventListener("change", () => saveCharacter(character));

  const image = document.createElement("img");
  image.src = character.idleImage;
  image.alt = ""; // 바로 아래에 이름이 있어서, 스크린 리더가 두 번 읽지 않게 비워 둔다

  card.append(radio, image, character.name);

  if (locked) {
    const link = document.createElement("a");
    link.href = character.plotPage;
    link.target = "_blank";
    link.textContent = "대화를 나눠보세요!";
    // 카드마다 링크 문구가 같아서, 스크린 리더가 누구의 링크이고 잠겨 있다는 것까지 읽게 한다
    link.ariaLabel = `${character.name} 잠김, ${link.textContent}`;
    radio.ariaLabel = `${character.name} 잠김`; // 안 정하면 카드 안의 링크까지 합쳐서 이름을 두 번 읽는다
    card.append(link);
  }

  return card;
};

// 켜짐 상태와 키보드 조작을 브라우저가 해줘서 버튼 대신 checkbox를 쓴다
const petSwitch = document.querySelector<HTMLInputElement>("#pet-visible");
if (petSwitch) {
  petSwitch.checked = await loadPetVisible();
  petSwitch.addEventListener("change", () => savePetVisible(petSwitch.checked));
}

const selected = await loadSelectedCharacter();
const rooms = await loadSyncedRooms();
document
  .querySelector("#characters")
  ?.append(
    ...CHARACTERS.map((character) =>
      createCard(
        character,
        character.id === selected?.id,
        !rooms[character.id],
      ),
    ),
  );

document.querySelector("#sync")?.addEventListener("click", openRoomList);
