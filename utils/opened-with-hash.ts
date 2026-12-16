// 확장 프로그램이 해시를 붙여서 새로 연 탭인지 확인한다. 새로고침이나 뒤로 가기로 다시 열린 탭이면 또 실행하지 않는다
// 해시를 지우면 zeta의 Next.js가 처음 주소를 다시 써서 되살아날 때가 있어, 지우지 않고 탭이 열린 방법을 본다
export const isOpenedWithHash = (hash: string) => {
  const [navigation] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  return location.hash === hash && navigation?.type === "navigate";
};
