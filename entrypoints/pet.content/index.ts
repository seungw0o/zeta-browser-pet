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
        const pet = document.createElement("div");
        pet.className = "pet";
        pet.textContent = "zeta";
        container.append(pet);
      },
    });
    ui.mount();
  },
});
