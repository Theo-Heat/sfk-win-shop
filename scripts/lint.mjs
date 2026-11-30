// Syntax check of each source file (npm runs scripts in cmd.exe on Windows: no shell glob there).
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
for (const f of readdirSync('src').filter((n) => n.endsWith('.mjs'))) execFileSync(process.execPath, ['--check', `src/${f}`], { stdio: 'inherit' });
console.log('lint ok');
