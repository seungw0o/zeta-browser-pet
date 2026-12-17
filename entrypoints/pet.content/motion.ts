export const squash = (petImage: HTMLImageElement) => {
  petImage.classList.remove("squash");
  // 클래스를 뺀 상태를 브라우저가 먼저 계산해야 연속 클릭에도 처음부터 다시 재생된다
  void petImage.offsetWidth;
  petImage.classList.add("squash");
};

export const startSwing = (petBody: HTMLElement) => {
  petBody.classList.add("dragging");
};

export const lean = (petBody: HTMLElement, toRight: boolean) => {
  petBody.classList.toggle("to-right", toRight);
  petBody.classList.toggle("to-left", !toRight);
};

export const stopSwing = (petBody: HTMLElement) => {
  // 애니메이션만 빼면 흔들리던 각도에서 한 번에 똑바로 선다
  // 지금 각도를 적어 뒀다가 지워서 transition으로 돌아오게 한다
  petBody.style.rotate = getComputedStyle(petBody).rotate;
  petBody.classList.remove("dragging", "to-right", "to-left");
  void petBody.offsetWidth; // 적어 둔 각도를 브라우저가 먼저 계산해야 거기서부터 돌아온다
  petBody.style.rotate = "";
};
