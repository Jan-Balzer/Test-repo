#!/bin/node

import fs from 'fs';
import path from 'path';
import { blue, gray, green, red, yellow } from './functions/colors.js';

// .............................................................................
const fileNameRexp = /(\.ts|\.md|\.dart|\.log|\.js|\.json|\.yaml)$/;
const excludedFiles = ['create-a-new-typescript-repo.md', 'rename-class.js'];

// .............................................................................

const isExcluded = (fileName) => {
  return excludedFiles.includes(fileName);
};

const shouldProcessFile = (file) =>
  fileNameRexp.test(file) && !isExcluded(file);

if (process.argv.length < 4) {
  const usage = red('Usage:');
  const script = yellow(path.basename(process.argv[1]));
  const classA = green('ClassA');
  const classB = blue('ClassB');
  console.error([usage, script, classA, classB].join(' '));
  process.exit(1);
}

const classA = process.argv[2];
const classB = process.argv[3];

const toKebabCase = (str) => {
  return str.replace(/(?<=[a-z0-9])([A-Z])/g, '-$1').toLowerCase();
};

const toLowerCamelCase = (str) => {
  return str.replace(/([-_]\w)/g, (matches) => matches[1].toUpperCase());
};

const toUpperCamelCase = (str) => {
  return str.replace(/(?:^|[-_])(\w)/g, (_, c) => (c ? c.toUpperCase() : ''));
};

const classALower = toLowerCamelCase(classA);
const classBLower = toLowerCamelCase(classB);
const classAUpper = toUpperCamelCase(classA);
const classBUpper = toUpperCamelCase(classB);
const classAKebab = toKebabCase(classA);
const classBKebab = toKebabCase(classB);
const classASnake = classAKebab.replace(/-/g, '_');
const classBSnake = classBKebab.replace(/-/g, '_');

const replaceIncludesFirst = (directory) => {
  const files = fs.readdirSync(directory, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(directory, file.name);

    if (file.isDirectory()) {
      if (ignoreDirectory(file)) continue;
      replaceIncludesFirst(fullPath);
    } else if (shouldProcessFile(file.name)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(
        new RegExp(`(\\/)${classAKebab}(\\.ts)?([\\.\\/\\'\\\"\\\\])`, 'g'),
        `$1${classBKebab}$2$3`,
      );
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
};

const ignoreDirectory = (directory) => {
  return (
    (directory.name.startsWith('.') && !directory.name.startsWith('.vscode')) ||
    directory.name === 'node_modules'
  );
};

const replaceInFiles = (directory) => {
  const files = fs.readdirSync(directory, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(directory, file.name);

    if (file.isDirectory()) {
      if (ignoreDirectory(file)) continue;
      replaceInFiles(fullPath);
    } else if (shouldProcessFile(file.name)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content
        .replace(new RegExp(classAUpper, 'g'), classBUpper)
        .replace(new RegExp(classALower, 'g'), classBLower)
        .replace(new RegExp(classAKebab, 'g'), classBKebab)
        .replace(new RegExp(classASnake, 'g'), classBSnake);
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
};

const renameFiles = (directory) => {
  const files = fs.readdirSync(directory, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(directory, file.name);

    if (file.isDirectory()) {
      if (ignoreDirectory(file)) continue;
      renameFiles(fullPath);
    }
    // Replace Kebab case classes (typescript)
    else if (file.name.includes(classAKebab)) {
      const newFileName = file.name.replace(classAKebab, classBKebab);
      fs.renameSync(fullPath, path.join(directory, newFileName));
    }
    // Replace Snake case classes (dart)
    else if (file.name.includes(classASnake)) {
      const newFileName = file.name.replace(classASnake, classBSnake);
      fs.renameSync(fullPath, path.join(directory, newFileName));
    } else if (file.name.includes(classASnake)) {
      const newFileName = file.name.replace(classASnake, classBKebclassASnake);
      fs.renameSync(fullPath, path.join(directory, newFileName));
    }
  }
};

console.log(gray('Replacing includes first...'));
replaceIncludesFirst('.');

console.log(gray('Renaming files...'));
renameFiles('.');

console.log(gray('Replacing occurrences in files...'));
replaceInFiles('.');

console.log(green('Done.'));
