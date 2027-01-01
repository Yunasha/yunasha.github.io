// be patient. wait for everything to load first
document.addEventListener("DOMContentLoaded", () => {
  // console.log("loaded");

  const buttonsTag = "tab-button";
  const contentsTag = "tab-content";
  const buttonActive = "tab-active";
  const contentGone = "tab-gone";

  // Event Delegation: One listener to rule them all
  document.addEventListener("click", (event) => {
    const element = /** @type {HTMLElement} */ (event.target);

    // just works on everything, but button is preferable
    const attribute = element.getAttribute(buttonsTag);
    if (!attribute) {
      return;
    }

    const [group, name] = attribute.split("-");

    const contents = document.querySelectorAll(`[${contentsTag}^=${group}]`);
    const buttons = document.querySelectorAll(`[${buttonsTag}^=${group}]`);

    // clear buttons state
    buttons.forEach((button) => {
      button.removeAttribute(buttonActive);
    });

    contents.forEach((content) => {
      content.setAttribute(contentGone, "");
      if (content.getAttribute(contentsTag) == attribute) {
        content.removeAttribute(contentGone);

        // activate all buttons with the same attribute
        buttons.forEach((button) => {
          if (button.getAttribute(buttonsTag) == attribute) {
            button.setAttribute(buttonActive, "");
          }
        });
      }
    });
  });

  // Mutation Observer: when something is not a click
});
