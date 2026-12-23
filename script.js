// Anything with data-baa says something when clicked. Sheep are like that.
(function () {
  var lines = [
    "Baa! (That's Ancient Greek for \"hello\".)",
    "Zeus has been notified. He does not care.",
    "No data was harmed in the making of this click.",
    "The Oracle predicts: one more run.",
    "Baa-sically, your secrets are safe.",
    "Hermes delivered this message. Late, as usual.",
    "Fleece be with you."
  ];
  var toast = document.createElement("div");
  toast.className = "baa";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var i = 0, timer;
  document.querySelectorAll("[data-baa]").forEach(function (el) {
    el.style.cursor = "pointer";
    el.addEventListener("click", function () {
      toast.textContent = lines[i++ % lines.length];
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
    });
  });
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
