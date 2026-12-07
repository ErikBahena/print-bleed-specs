#!/usr/bin/env node
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node inspect-png-dpi.mjs <file.png>");
  process.exit(1);
}

const buf = fs.readFileSync(file);
const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (buf.length < 33 || sig.some((b, i) => buf[i] !== b)) {
  console.error("Not a valid PNG file.");
  process.exit(1);
}

const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
let offset = 8;
let phys = null;

while (offset + 12 <= buf.length) {
  const len = buf.readUInt32BE(offset);
  const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
  if (type === "pHYs" && len === 9) {
    const ppuX = buf.readUInt32BE(offset + 8);
    const ppuY = buf.readUInt32BE(offset + 12);
    const unit = buf.readUInt8(offset + 16);
    phys = {
      unit,
      dpiX: unit === 1 ? Math.round(ppuX / 39.37007874) : null,
      dpiY: unit === 1 ? Math.round(ppuY / 39.37007874) : null,
    };
    break;
  }
  if (type === "IEND") break;
  offset += 12 + len;
}

console.log(`File: ${file}`);
console.log(`Dimensions: ${width} × ${height} px`);
if (phys && phys.dpiX) {
  console.log(`pHYs chunk: PRESENT (${phys.dpiX} × ${phys.dpiY} DPI)`);
} else {
  console.log("pHYs chunk: MISSING (print uploaders may default this PNG to 72 DPI!)");
}
console.log(`Physical size @ 300 DPI: ${(width / 300).toFixed(2)}" × ${(height / 300).toFixed(2)}"`);
console.log(`Physical size @ 600 DPI: ${(width / 600).toFixed(2)}" × ${(height / 600).toFixed(2)}"`);
