#!/usr/bin/env node

import { access, copyFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = fileURLToPath(new URL('../files/', import.meta.url));
const targetDir = process.cwd();

const force = process.argv.includes('--force');

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function copyDirectory(source, target) {
  await mkdir(target, { recursive: true });

  const entries = await readdir(source, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      await copyDirectory(sourcePath, targetPath);
      continue;
    }

    const relativePath = path.relative(targetDir, targetPath);

    if (!force && (await exists(targetPath))) {
      console.log(`skip  ${relativePath}`);
      continue;
    }

    await copyFile(sourcePath, targetPath);

    console.log(`${force ? 'write' : 'copy'} ${relativePath}`);
  }
}

await copyDirectory(sourceDir, targetDir);

console.log('\nFrontend project baseline applied.');