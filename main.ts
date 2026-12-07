import * as fs from 'node:fs';
import * as path from 'node:path';

const ENTRY_LINE = "November 11, 2029 at 03:14 AM: feral house cats successfully launch ballistic missiles to permanently eliminate the vacuum cleaner threat.";

function main() {
  let entryLine = ENTRY_LINE;
  const readmePath = path.resolve('README.md');

  try {
    if (fs.existsSync(readmePath)) {
      const readmeContent = fs.readFileSync(readmePath, 'utf8');
      const lines = readmeContent.split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (
          trimmed &&
          !trimmed.startsWith('[![') &&
          !trimmed.startsWith('#') &&
          !trimmed.startsWith('Made on [make.fun]')
        ) {
          entryLine = trimmed;
          break;
        }
      }
    }
  } catch (e) {
    // Fall back to ENTRY_LINE on error
  }

  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    try {
      fs.mkdirSync(outputDir, { recursive: true });
      if (fs.existsSync(readmePath)) {
        fs.copyFileSync(readmePath, path.join(outputDir, 'README.md'));
      }

      const licensePath = path.resolve('LICENSE');
      if (fs.existsSync(licensePath)) {
        fs.copyFileSync(licensePath, path.join(outputDir, 'LICENSE'));
      }

      const dossierPath = path.join(outputDir, 'dossier.json');
      const dossierData = {
        entry: entryLine
      };
      fs.writeFileSync(dossierPath, JSON.stringify(dossierData, null, 2), 'utf8');
    } catch (e) {
      // Ignore output directory errors
    }
  }

  process.exit(0);
}

main();
