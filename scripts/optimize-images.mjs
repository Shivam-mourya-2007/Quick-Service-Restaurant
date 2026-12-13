import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const TARGETS = [
  {
    input: 'apps/web/design-src/splash-background.png',
    output: 'apps/web/src/assets/splash/background.webp',
    webpOptions: { quality: 97, effort: 6, smartSubsample: true },
  },
  {
    input: 'apps/web/design-src/onboarding-bg.png',
    output: 'apps/web/src/assets/onboarding/bg.webp',
    webpOptions: { quality: 97, effort: 6, smartSubsample: true },
  },
  {
    input: 'apps/web/design-src/splash-logo.png',
    output: 'apps/web/src/assets/splash/logo.webp',
    webpOptions: { quality: 82, effort: 6 },
  },
  {
    input: 'apps/web/design-src/onboarding-hero.png',
    output: 'apps/web/src/assets/onboarding/hero.webp',
    webpOptions: { quality: 82, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/bg.png',
    output: 'apps/web/src/assets/cards/bg.webp',
    webpOptions: { quality: 97, effort: 6, smartSubsample: true },
  },
  {
    input: 'apps/web/design-src/cards/hdfc.png',
    output: 'apps/web/src/assets/cards/hdfc.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/icici.png',
    output: 'apps/web/src/assets/cards/icici.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/axis.png',
    output: 'apps/web/src/assets/cards/axis.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/sbi.png',
    output: 'apps/web/src/assets/cards/sbi.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/kotak.png',
    output: 'apps/web/src/assets/cards/kotak.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/cards/amex.png',
    output: 'apps/web/src/assets/cards/amex.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
  {
    input: 'apps/web/design-src/location/map-hero.png',
    output: 'apps/web/src/assets/location/map-hero.webp',
    webpOptions: { quality: 92, effort: 6 },
  },
]

async function run() {
  for (const { input, output, webpOptions } of TARGETS) {
    const inputPath = path.resolve(input)
    const outputPath = path.resolve(output)

    const inputStat = await fs.stat(inputPath)
    const image = sharp(inputPath)
    const metadata = await image.metadata()

    await image.webp(webpOptions).toFile(outputPath)
    const outputStat = await fs.stat(outputPath)

    const reduction = (((inputStat.size - outputStat.size) / inputStat.size) * 100).toFixed(1)
    console.log(
      `${input} -> ${output} | ${metadata.width}x${metadata.height} | ` +
        `${(inputStat.size / 1024).toFixed(1)} KB -> ${(outputStat.size / 1024).toFixed(1)} KB (-${reduction}%)`,
    )
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
