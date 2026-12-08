// 합격플랜 체험판의 "시험 일정·접수 알림 받기" (선택 동의). 이메일과 시험 이름만 저장하고 1년 뒤 자동 삭제.
import { pipe, kvReady } from "./kv.js";
import { ipOf } from "./ratelimit.js";

export const LEAD_TTL = 365 * 86400;
const EMAIL_RE = /^[^\s@<>"',;]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
const EXAM_RE = /^[a-z0-9-]{1,40}$/;

export async function saveLead(h, req) {
  if (!kvReady()) return false;
  const email = String(h.em || "").trim().toLowerCase();
  const exam = String(h.x || "");
  if (h.ok !== 1 || !EMAIL_RE.test(email) || !EXAM_RE.test(exam)) return false;
  const rl = `rl:lead:${ipOf(req)}`;
  const [n] = await pipe([["INCR", rl], ["EXPIRE", rl, 3600, "NX"]]);
  if (Number(n) > 5) return false; // 한 IP에서 1시간에 5건까지
  const id = `${email}|${exam}`, now = Date.now();
  await pipe([
    ["SET", `a:lead:${id}`, JSON.stringify({ e: email, x: exam, at: new Date(now).toISOString() }), "EX", LEAD_TTL],
    ["ZADD", "a:leads", now, id],
    ["ZREMRANGEBYSCORE", "a:leads", 0, now - LEAD_TTL * 1000],
  ]);
  return true;
}

export async function listLeads() {
  const [ids] = await pipe([["ZREVRANGE", "a:leads", 0, 1999]]);
  if (!ids || !ids.length) return [];
  const vals = await pipe(ids.map(id => ["GET", `a:lead:${id}`]));
  return vals.map(v => { try { return JSON.parse(v); } catch { return null; } }).filter(Boolean);
}

export async function deleteLead(email, exam) {
  const id = `${String(email).trim().toLowerCase()}|${exam}`;
  await pipe([["DEL", `a:lead:${id}`], ["ZREM", "a:leads", id]]);
}
