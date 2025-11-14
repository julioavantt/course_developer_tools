document.ontouchstart = (ev) => console.log("touchstart", ev);
document.ontouchmove = (ev) => console.log("touchmove", ev);
document.ontouched = (ev) => console.log("touchend", ev);
