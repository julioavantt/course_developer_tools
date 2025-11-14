document.body.onblur = () => console.log("BLUR");

const input = document.querySelector("input");

input.onmouseover = () => console.log("OVER");

input.addEventListener("change", () => console.log("CHANGE"));
