let img = $$("img");

let list = [];

for (let i = 0; i < img.length; i++) {
  if (img[i].src.startsWith("https")) {
    list.push(img[i].src);
  }
}

console.table(list);
