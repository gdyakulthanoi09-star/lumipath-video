// node kiem-at.cjs <N>: soát mọi at()/at0() trong src/scenes/BaiNVideo.tsx có khớp chữ trong src/voN.json không (có tính bảng CU của bản 2).
const fs = require('fs'); const N = process.argv[2];
const vo = JSON.parse(fs.readFileSync(`src/vo${N}.json`, 'utf8'));
const src = fs.readFileSync(`src/scenes/Bai${N}Video.tsx`, 'utf8');
const norm = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}.]/gu, '').replace(/\.+$/, '');
const m = src.match(/const CU: Record<number, number> = \{([^}]*)\}/); const CU = {};
if (m) for (const p of m[1].split(',')) { const [a, b] = p.split(':').map((x) => +x.trim()); CU[a] = b; }
let bad = 0, n = 0;
for (const x of src.matchAll(/\b(at0?)\((\d+), '([^']+)'(?:, (\d+))?\)/g)) {
  n++; let i = +x[2]; if (x[1] === 'at' && m) i = CU[i];
  const k = norm(x[3]), idx = +(x[4] || 0);
  const c = vo[i - 1] ? vo[i - 1].words.filter((w) => norm(w.w) === k).length : 0;
  if (c <= idx) { bad++; console.log('THIẾU', x[0], '-> cảnh', i, ':', vo[i - 1] ? vo[i - 1].words.map((w) => w.w).join(' ') : 'không có'); }
}
console.log(`${n} mốc, lỗi ${bad}`);
