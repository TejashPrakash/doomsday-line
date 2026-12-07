import * as fs from 'node:fs';
import * as path from 'node:path';

function readEntry() {
  const readmePath = path.resolve('README.md');
  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  const lines = readmeContent.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (
      !trimmed ||
      trimmed.startsWith('[![') ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('Made on [make.fun]')
    ) {
      continue;
    }
    return trimmed;
  }
  throw new Error('Entry line not found in README.md');
}

function main() {
  const entryLine = readEntry();
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    fs.mkdirSync(outputDir, { recursive: true });
    const readmePath = path.resolve('README.md');
    fs.copyFileSync(readmePath, path.join(outputDir, 'README.md'));
    
    const licensePath = path.resolve('LICENSE');
    if (fs.existsSync(licensePath)) {
      fs.copyFileSync(licensePath, path.join(outputDir, 'LICENSE'));
    }

    const dossierPath = path.join(outputDir, 'dossier.json');
    const dossierData = {
      entry: entryLine
    };
    fs.writeFileSync(dossierPath, JSON.stringify(dossierData, null, 2), 'utf8');
  }
}

main();
