import sharp from "sharp";
import { profile } from "../../data/profile";
import { links } from "../../data/links";

export const prerender = true;

export async function GET() {
  const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const [role, topics] = profile.headline.split(" | ");
  const rings = Array.from({ length: 10 }, (_, i) =>
    `<ellipse rx="118" ry="48" transform="rotate(${i * 18})"/>`
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f8f6ef"/>
    <g fill="none" stroke="#bd4429" stroke-width="3" transform="translate(1004 303)">${rings}</g>
    <path d="M64 115H1136 M64 515H1136" stroke="#69726a"/>
    <text x="64" y="84" font-family="monospace" font-size="24" fill="#205c51">${new URL(links.website).host}</text>
    <text x="59" y="279" font-family="Georgia,serif" font-size="75" fill="#192923">${escape(profile.name)}</text>
    <text x="64" y="350" font-family="Georgia,serif" font-size="42" fill="#205c51">${escape(role)}</text>
    <text x="64" y="407" font-family="sans-serif" font-size="31" fill="#424f48">${escape(topics)}</text>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
