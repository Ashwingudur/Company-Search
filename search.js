// Search logic, no page code here, so it can be tested with node.
const SUFFIXES = new Set(["private", "pvt", "limited", "ltd"]);

const words = s => (s || "").toLowerCase().replace(/&/g, " and ")
  .replace(/[.']/g, "").split(/[^a-z0-9]+/).filter(w => w && !SUFFIXES.has(w));

// Edit distance; swapped neighbouring letters count as one mistake.
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1])
        d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
  return d[a.length][b.length];
}

// How well one typed word matches one name word, 0 to 1.
function wordScore(q, w) {
  if (q === w) return 1;
  if (w.startsWith(q)) return 0.9;
  const allowed = q.length >= 8 ? 2 : q.length >= 4 ? 1 : 0;
  if (!allowed) return 0;
  // also compare with the start of the word, for half-typed misspellings
  const dist = Math.min(distance(q, w), distance(q, w.slice(0, q.length)));
  return dist <= allowed ? 0.8 - 0.15 * dist : 0;
}

function nameScore(q, name) {
  const n = words(name);
  if (!n.length) return 0;
  let total = 0;
  for (const t of q) {
    const best = Math.max(...n.map(w => wordScore(t, w)));
    if (!best) { total = 0; break; }   // every typed word must match
    total += best;
  }
  // "bluepeakinfra" or "blue peak": compare with spaces removed
  const joined = n.join("").startsWith(q.join("")) ? 0.85 : 0;
  const score = Math.max(total / q.length, joined);
  return score && score - 0.01 * Math.max(0, n.length - q.length);
}

function search(companies, query, { state = "", status = "" } = {}) {
  const pool = companies.filter(c => (!state || c.state === state) && (!status || c.status === status));
  const raw = query.trim();
  if (!raw) return pool.map(company => ({ company, score: 0 }));

  const id = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const looksLikeNumber = /^[UL]\d/.test(id) || /^\d{5,}$/.test(id);
  const q = words(raw);

  return pool.map(company => {
    const num = company.company_number;
    if (looksLikeNumber) {
      const score = num === id ? 2 : num.includes(id) ? 1
        : id.length >= 18 && distance(id, num) <= 2 ? 0.5 : 0;
      return { company, score, why: score === 0.5 ? "Close company number" : "" };
    }
    if (!q.length) return { company, score: 0 };
    const now = nameScore(q, company.name);
    const old = nameScore(q, company.old_name) * 0.95;
    return old > now ? { company, score: old, why: "Matched old name" } : { company, score: now };
  }).filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || a.company.name.localeCompare(b.company.name));
}

// "active companies in Gujarat" -> filters + whatever is left to search.
function understand(query, states) {
  let text = query, state = "", status = "";
  const take = re => { const hit = re.test(text); if (hit) text = text.replace(re, " "); return hit; };
  for (const s of states) if (take(new RegExp(`\\b${s}\\b`, "i"))) { state = s; break; }
  const statuses = [["Active", /\bactive\b/i], ["Strike Off", /\b(strike|struck)[ -]?off\b/i],
    ["Under Liquidation", /\b(under )?liquidation\b/i], ["Amalgamated", /\b(amalgamated|merged)\b/i]];
  for (const [name, re] of statuses) if (take(re)) { status = name; break; }
  // filler words are dropped only when a filter was actually found
  if (state || status) text = text.replace(/\b(all|show|me|list|compan(y|ies)|in|from|of|with|that|are|is)\b/gi, " ");
  return { text: text.replace(/\s+/g, " ").trim(), state, status };
}

function parseCSV(text) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], row = rows[rows.length - 1];
    if (ch === '"') {
      if (quoted && text[i+1] === '"') { row[row.length-1] += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === "," && !quoted) row.push("");
    else if (ch === "\n" && !quoted) rows.push([""]);
    else if (ch !== "\r") row[row.length-1] += ch;
  }
  const [head, ...body] = rows.filter(r => r.length > 1);
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

if (typeof module !== "undefined") module.exports = { search, parseCSV, understand };
