export const squash = (petImage: HTMLImageElement) => {
  petImage.classList.remove("squash");
  // 클래스를 뺀 상태를 브라우저가 먼저 계산해야 연속 클릭에도 처음부터 다시 재생된다
  void petImage.offsetWidth;
  petImage.classList.add("squash");
};
