import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();
const SEQUENCE_DIR = path.join(ROOT, "public", "sequence");

function assertValidWebpSequence(dirPath, expectedWidth, expectedHeight) {
  const files = fs.readdirSync(dirPath).sort();
  assert.equal(files.length, 75);

  for (let i = 0; i < 75; i += 1) {
    const expectedName = `frame_${String(i).padStart(2, "0")}_delay-0.067s.webp`;
    assert.equal(files[i], expectedName);

    const buf = fs.readFileSync(path.join(dirPath, files[i]));
    assert.equal(buf.toString("ascii", 0, 4), "RIFF");
    assert.equal(buf.toString("ascii", 8, 12), "WEBP");

    const chunk = buf.toString("ascii", 12, 16);
    assert.equal(chunk, "VP8 ");
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    assert.equal(width, expectedWidth);
    assert.equal(height, expectedHeight);
  }
}

test("public/sequence contains exactly 75 valid 800x450 WebP frames", () => {
  assertValidWebpSequence(SEQUENCE_DIR, 800, 450);
});

test("public/sequence-mobile contains exactly 75 valid 800x1422 WebP frames", () => {
  const mobileDir = path.join(ROOT, "public", "sequence-mobile");
  assertValidWebpSequence(mobileDir, 800, 1422);
});

test("responsive sequence selection and frame mapping support desktop and mobile", () => {
  const seqSrc = fs.readFileSync(
    path.join(ROOT, "src", "lib", "sequence.ts"),
    "utf8"
  );
  const scrollAnimSrc = fs.readFileSync(
    path.join(ROOT, "src", "components", "animation", "ScrollAnimation.tsx"),
    "utf8"
  );

  assert.match(seqSrc, /MOBILE_SEQUENCE_CONFIG/);
  assert.match(seqSrc, /width:\s*800,\s*\r?\n\s*height:\s*1422/);
  assert.match(seqSrc, /selectSequenceVariant/);
  assert.match(seqSrc, /mapProgressToFrameIndex/);
  assert.match(scrollAnimSrc, /data-sequence-variant/);
  assert.match(scrollAnimSrc, /loadedMap\.clear\(\)/);
});

test("portfolio data contains finalized projects, experience, contacts, and client project separation", () => {
  const portfolioSrc = fs.readFileSync(
    path.join(ROOT, "src", "data", "portfolio.ts"),
    "utf8"
  );

  assert.match(portfolioSrc, /https:\/\/www\.linkedin\.com\/in\/krrish2006\//);
  assert.match(portfolioSrc, /https:\/\/github\.com\/TaankKrish/);
  assert.match(portfolioSrc, /mailto:chandrakrish2006@gmail\.com/);
  assert.match(portfolioSrc, /https:\/\/github\.com\/TaankKrish\/Acadexa/);
  assert.match(portfolioSrc, /https:\/\/github\.com\/TaankKrish\/PrepTalk/);
  assert.match(portfolioSrc, /https:\/\/github\.com\/TaankKrish\/GymApp/);
  assert.match(portfolioSrc, /https:\/\/github\.com\/TaankKrish\/ClauseShield/);
  assert.match(portfolioSrc, /ADV KULDEEP/);
  assert.match(portfolioSrc, /Sahitya Sanskriti Patrika/);
  assert.match(portfolioSrc, /AWS Student Builder Group, MAIT/);
  assert.match(portfolioSrc, /Work in Progress/);
});

test("Hero and ScrollAnimation implement live frame counter and reduced motion guard", () => {
  const scrollAnimSrc = fs.readFileSync(
    path.join(ROOT, "src", "components", "animation", "ScrollAnimation.tsx"),
    "utf8"
  );
  const heroSrc = fs.readFileSync(
    path.join(ROOT, "src", "components", "sections", "HeroSection.tsx"),
    "utf8"
  );

  assert.match(scrollAnimSrc, /prefers-reduced-motion:\s*reduce/);
  assert.match(scrollAnimSrc, /findNearestLoadedFrame/);
  assert.match(scrollAnimSrc, /requestAnimationFrame/);
  assert.match(heroSrc, /onFrameChange=\{handleFrameChange\}/);
  assert.match(heroSrc, /formattedCurrent/);
  assert.match(heroSrc, /max-w-\[90rem\]/);
  assert.match(heroSrc, /data-reveal-stage="2"/);
  assert.match(heroSrc, /data-reveal-stage="3"/);
  assert.match(heroSrc, /data-reveal-stage="4"/);
  assert.match(heroSrc, /data-reveal-stage="5"/);
  assert.match(heroSrc, /data-reveal-stage="5-indicator"/);
  assert.match(heroSrc, /prefers-reduced-motion:\s*reduce/);
  assert.match(heroSrc, /tabIndex=\{ctasFactor < 0\.05 \? -1 : undefined\}/);
});

test("technical SEO foundation files, JSON-LD, and safe external link attributes exist", () => {
  assert.equal(fs.existsSync(path.join(ROOT, "src", "app", "icon.svg")), true);
  assert.equal(fs.existsSync(path.join(ROOT, "src", "app", "robots.ts")), true);
  assert.equal(fs.existsSync(path.join(ROOT, "src", "app", "sitemap.ts")), true);
  assert.equal(fs.existsSync(path.join(ROOT, "src", "lib", "seo.ts")), true);

  const contactSrc = fs.readFileSync(
    path.join(ROOT, "src", "components", "sections", "ContactSection.tsx"),
    "utf8"
  );
  const pageSrc = fs.readFileSync(
    path.join(ROOT, "src", "app", "page.tsx"),
    "utf8"
  );
  assert.match(contactSrc, /noopener noreferrer/);
  assert.match(pageSrc, /application\/ld\+json/);
});
