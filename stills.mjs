// Đóng gói một lần, chụp nhiều khung hình: node stills.mjs <khung1,khung2,...> [tỉ lệ]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const frames = process.argv[2].split(',').map(Number); const scale = Number(process.argv[3] ?? 0.5);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, timeoutInMilliseconds: 180000, id: process.argv[4] ?? 'ClaudeAI', inputProps: {}});
for (const frame of frames) {
  const out = `${process.argv[5] ?? 'out/stills'}/f-${String(frame).padStart(5, '0')}.png`;
  await renderStill({timeoutInMilliseconds: 180000, composition, serveUrl, output: out, frame, scale, chromiumOptions: {gl: 'angle'}});
  console.log('chụp', out);
}
// Dọn bản đóng gói tạm (mỗi lần ~450 MB trong %TEMP%; 08/12/2026 ổ C đầy vì 52 bản sót lại)
fs.rmSync(serveUrl, {recursive: true, force: true});
