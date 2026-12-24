import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
let start = 0;
while (start < data.length) {
  let end = data.indexOf(10, start);
  if (end < 0) {
    end = data.length;
  }
  data.subarray(start, end).reverse();
  start = end + 1;
}
for (let i = 0; i < data.length; i++) {
  if ((data[i] & 192) === 128) {
    let j = i;
    while ((data[j] & 192) === 128) {
      j++;
    }
    data.subarray(i, j + 1).reverse();
    i = j;
  }
}
const output =
  data.length && data[data.length - 1] !== 10
    ? Buffer.concat([data, Buffer.from("\n")])
    : data;
writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
