import fs from 'fs';
import path from 'path';

const title = process.argv[2];
if (!title) {
  console.error('Please provide a title');
  process.exit(1);
}

const slug = title.toLowerCase().replace(/\s+/g, '-');
const contentDir = path.join(process.cwd(), 'content');
const filePath = path.join(contentDir, `${slug}.md`);

const template = `---
title: "${title}"
date: "${new Date().toISOString().split('T')[0]}"
---

Write your post here.
`;

fs.writeFileSync(filePath, template);
console.log(`Created new post at ${filePath}`);
