// 사용: node scripts/fix-chapter-nav.mjs  → trial/*.html 교재 화면 하단 버튼 정리
import fs from "node:fs";
import path from "node:path";
import { fixChapterNav } from "../lib/chapter-nav.js";
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "trial");
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".html"))) {
  const p = path.join(dir, f), a = fs.readFileSync(p, "utf8"), b = fixChapterNav(a);
  if (a !== b) { fs.writeFileSync(p, b); console.log("고침", f, (b.match(/다 읽었어요/g)||[]).length); }
}
