let buffer = new ArrayBuffer(10 * 1024 * 1024);

let view = new DataView(buffer);

for (let i = 0; i < buffer.byteLength; i++) {
 view.setUint8(i, i % 256);
}
