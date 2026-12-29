import sharp from "sharp";

const input = "public/og-image.svg";
const output = "public/og-image.png";

await sharp(input, { density: 144 })
  .resize(1200, 630, { fit: "contain", background: "#F3F1EA" })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(output);

console.info(`Generated social preview: ${output} (1200 × 630 PNG)`);
