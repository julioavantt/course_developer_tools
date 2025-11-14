const alpha = document.querySelector("#alpha");
const beta = document.querySelector("#beta");
const gamma = document.querySelector("#gamma");

window.addEventListener("deviceorientation", function (ev) {
  alpha.textContent = ev.alpha.toFixed(2);
  beta.textContent = ev.beta.toFixed(2);
  gamma.textContent = ev.gamma.toFixed(2);
});
