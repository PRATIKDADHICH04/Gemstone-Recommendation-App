const fs = require('fs');
const path = require('path');

const EXCLUDED_DIRS = [
  'node_modules',
  '.git',
  '.astro',
  '.vite',
  'dist',
  '.vscode',
  '.agents',
  '.claude',
  '.gemini',
];

const INCLUDED_EXTENSIONS = [
  '.js',
  '.mjs',
  '.astro',
  '.css',
  '.json',
];

const EXCLUDED_FILES = [
  'package-lock.json',
  'skills-lock.json',
  '.env',
  'codebase_bundle.md',
  'bundle_code.js'
];

function getFileTree(dir, prefix = '') {
  let results = '';
  const list = fs.readdirSync(dir);
  
  // Sort directories first, then files
  const items = list
    .map(name => {
      const fullPath = path.join(dir, name);
      const stat = fs.statSync(fullPath);
      return { name, isDir: stat.isDirectory(), path: fullPath };
    })
    .filter(item => !EXCLUDED_DIRS.includes(item.name) && !EXCLUDED_FILES.includes(item.name))
    .sort((a, b) => (b.isDir - a.isDir) || a.name.localeCompare(b.name));

  items.forEach((item, index) => {
    const isLast = index === items.length - 1;
    const marker = isLast ? '└── ' : '├── ';
    results += `${prefix}${marker}${item.name}\n`;
    
    if (item.isDir) {
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      results += getFileTree(item.path, nextPrefix);
    }
  });
  
  return results;
}

function traverseDirectory(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!EXCLUDED_DIRS.includes(file)) {
        traverseDirectory(filePath, fileList);
      }
    } else {
      const ext = path.extname(file);
      if (INCLUDED_EXTENSIONS.includes(ext) && !EXCLUDED_FILES.includes(file)) {
        fileList.push(filePath);
      }
    }
  });

  return fileList;
}

function getLanguage(filePath) {
  const ext = path.extname(filePath);
  switch (ext) {
    case '.js':
    case '.mjs':
      return 'javascript';
    case '.json':
      return 'json';
    case '.css':
      return 'css';
    case '.astro':
      return 'html'; // markdown syntax highlighter handles astro best as html or markdown
    default:
      return '';
  }
}

function main() {
  const workspaceRoot = __dirname;
  console.log(`Scanning workspace root: ${workspaceRoot}`);

  let outputContent = `# AstraGem Project Codebase Bundle\n\n`;
  outputContent += `This document contains the complete source code and directory layout of the AstraGem Gemstone Recommendation application. It is compiled for ingestion by Claude AI to analyze, locate issues, and optimize the codebase.\n\n`;

  outputContent += `## 📁 Project Directory Tree\n\n\`\`\`\n`;
  outputContent += `Gem-Stone-App-main/\n`;
  outputContent += getFileTree(workspaceRoot);
  outputContent += `\`\`\`\n\n`;

  const filesToBundle = traverseDirectory(workspaceRoot);
  
  // Sort files for consistent order
  filesToBundle.sort();

  console.log(`Bundling ${filesToBundle.length} files...`);

  filesToBundle.forEach(filePath => {
    const relativePath = path.relative(workspaceRoot, filePath);
    const language = getLanguage(filePath);
    
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      outputContent += `\n---\n\n## 📄 File: ${relativePath}\n\n`;
      outputContent += `\`\`\`${language}\n`;
      outputContent += content;
      outputContent += `\n\`\`\`\n`;
    } catch (err) {
      console.error(`Error reading file ${relativePath}: ${err.message}`);
    }
  });

  const bundlePath = path.join(workspaceRoot, 'codebase_bundle.md');
  fs.writeFileSync(bundlePath, outputContent, 'utf8');
  console.log(`Successfully created codebase bundle at: ${bundlePath}`);
}

main();
