import { exec } from 'child_process';
import { readFile } from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';

const execPromise = promisify(exec);

// Get the current directory of the module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the extensions.json file
const extensionsFilePath = join(__dirname, '../.vscode/extensions.json');

async function installExtensions() {
  try {
    // Read and parse the extensions.json file
    const data = await readFile(extensionsFilePath, 'utf8');
    const extensions = JSON.parse(data).recommendations;

    if (!Array.isArray(extensions)) {
      console.error('Invalid format: "recommendations" should be an array.');
      process.exit(1);
    }

    // Install each recommended extension
    for (const extension of extensions) {
      console.log(`Installing extension: ${extension}`);
      try {
        const { stderr } = await execPromise(
          `code --install-extension ${extension}`,
        );
        if (stderr) {
          console.error(`Error output for ${extension}: ${stderr}`);
        } else {
          console.log(`Successfully installed: ${extension}`);
        }
      } catch (error) {
        console.error(`Error installing ${extension}: ${error.message}`);
      }
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

installExtensions();
