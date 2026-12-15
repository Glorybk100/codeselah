// Server-only: read intrinsic pixel dimensions of a PNG or WEBP in /public,
// so cover art (wide) and cover photos (tall) can be laid out differently.
import fs from "node:fs";
import path from "node:path";

export type Size = { width: number; height: number };

export function getPublicImageSize(publicPath: string): Size | undefined {
  try {
    const file = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
    const b = fs.readFileSync(file);

    // PNG: width/height are big-endian uint32 at bytes 16 and 20.
    if (b.length >= 24 && b.toString("ascii", 1, 4) === "PNG") {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    }

    // JPEG: scan the markers for a start-of-frame (SOFn), which holds the size.
    if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = b[i + 1];
        // SOF0..SOF15, excluding DHT(C4), DAC(C8) and DRI(CC): size is here.
        if (
          marker >= 0xc0 &&
          marker <= 0xcf &&
          marker !== 0xc4 &&
          marker !== 0xc8 &&
          marker !== 0xcc
        ) {
          return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }

    // WEBP (RIFF container): the format tag sits at byte 12.
    if (b.length >= 30 && b.toString("ascii", 0, 4) === "RIFF") {
      const fmt = b.toString("ascii", 12, 16);
      if (fmt === "VP8X") {
        const width = 1 + ((b[24] | (b[25] << 8) | (b[26] << 16)) & 0xffffff);
        const height = 1 + ((b[27] | (b[28] << 8) | (b[29] << 16)) & 0xffffff);
        return { width, height };
      }
      if (fmt === "VP8 ") {
        const width = (b[26] | (b[27] << 8)) & 0x3fff;
        const height = (b[28] | (b[29] << 8)) & 0x3fff;
        return { width, height };
      }
      if (fmt === "VP8L") {
        const b1 = b[22], b2 = b[23], b3 = b[24], b4 = b[25];
        const width = 1 + (((b2 & 0x3f) << 8) | b1);
        const height = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
        return { width, height };
      }
    }
  } catch {
    // fall through
  }
  return undefined;
}
