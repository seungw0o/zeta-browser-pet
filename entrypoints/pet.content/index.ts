import "./style.css";

export default defineContentScript({
  matches: ["<all_urls>"],
  cssInjectionMode: "ui",
  async main(ctx) {
    const ui = await createShadowRootUi(ctx, {
      name: "zeta-pet",
      position: "inline",
      anchor: "body",
      onMount(container) {
        const pet = document.createElement("img");
        pet.className = "pet";
        pet.src = browser.runtime.getURL("/assets/eve-idle.webp");
        pet.alt = "이브";
        container.append(pet);
      },
    });
    ui.mount();
  },
});
