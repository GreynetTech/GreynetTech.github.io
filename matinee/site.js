// Matinee public site: click a screenshot to see it full size.
// Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
// "The light shines in the darkness, and the darkness did not comprehend it." (John 1:5)
(() => {
  const dlg = document.createElement("dialog");
  dlg.className = "lb";
  const big = document.createElement("img");
  big.alt = "";
  dlg.appendChild(big);
  document.body.appendChild(dlg);
  dlg.addEventListener("click", () => dlg.close());
  document.querySelectorAll("figure.shot img").forEach(img => {
    img.addEventListener("click", () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      dlg.showModal();
    });
  });
})();
