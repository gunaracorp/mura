/**
 * Generate the 5 key MURA landing images using z-ai-web-dev-sdk.
 * Run with: bun run scripts/gen-images.ts
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public", "mura");

const jobs: { name: string; prompt: string; size: string }[] = [
  {
    name: "hero-kaaba.png",
    size: "1440x720",
    prompt:
      "The Holy Kaaba in Makkah at dawn, soft golden sunrise light bathing the Grand Mosque, gentle mist, pilgrims in white ihram circling the Kaaba, majestic and serene atmosphere, deep emerald and warm gold tones, cinematic wide-angle photograph, high detail, professional photography, peaceful and spiritual mood",
  },
  {
    name: "about-pilgrims.png",
    size: "864x1152",
    prompt:
      "Indonesian Muslim pilgrims in white ihram garments praying together with raised hands in du'a, warm golden hour light, soft emerald and amber color palette, serene spiritual atmosphere, blurred mosque architecture in background, dignified and reverent mood, professional documentary photography, vertical portrait orientation",
  },
  {
    name: "news-1.png",
    size: "1344x768",
    prompt:
      "Professional conference and coordination meeting, diverse Indonesian business professionals in modest attire seated around a modern conference table, presentation screen with abstract data, warm emerald and gold accent lighting, bright modern office, collaborative atmosphere, documentary photography style",
  },
  {
    name: "news-2.png",
    size: "1344x768",
    prompt:
      "Umrah guide training and certification ceremony, Indonesian Muslim men receiving certificates, modern training hall with emerald and gold decorations, professional development atmosphere, handshake and award moment, warm professional lighting, documentary photography",
  },
  {
    name: "news-3.png",
    size: "1344x768",
    prompt:
      "Peaceful still life of Umrah preparation items: a folded white ihram cloth, a Quran, prayer beads (tasbih), a passport, and a travel bag arranged neatly on a warm wooden surface, soft natural light, emerald and gold tones, minimal and elegant composition, flat lay photography, spiritual preparation mood",
  },
];

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const zai = await ZAI.create();

  for (const job of jobs) {
    const outPath = path.join(OUT_DIR, job.name);
    if (fs.existsSync(outPath)) {
      console.log(`↻ Skipped (exists): ${job.name}`);
      continue;
    }
    try {
      console.log(`⏳ Generating ${job.name} (${job.size})...`);
      const res = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size as never,
      });
      const b64 = res.data?.[0]?.base64;
      if (!b64) throw new Error("No base64 in response");
      fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`✓ Saved ${job.name} (${kb} KB)`);
    } catch (e) {
      console.error(`✗ Failed ${job.name}:`, (e as Error).message);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
