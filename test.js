const assert = require("assert");
const { search, parseCSV, understand } = require("./search.js");
const all = parseCSV(require("fs").readFileSync("companies.csv", "utf8"));
const top = q => search(all, q)[0]?.company.name;
assert.strictEqual(all.length, 600);

const target = "Quillon Agro India Private Limited";
for (const q of ["quillon agro india", "quilon agro india", "quillon agor india", "Quillon Agro India Pvt. Ltd.", "quillonagroindia",
                 "everline foods", "U91543WB1991PTC100411", "u91543wb1991ptc100114"])
  assert.strictEqual(top(q), target, q);

assert.strictEqual(search(all, "zzzzqqq").length, 0);
assert.strictEqual(search(all, "private limited").length, 0);
assert(search(all, "", { status: "Active" }).every(r => r.company.status === "Active"));

// every company must be findable by its own number and its own name
for (const c of all) {
  assert.strictEqual(search(all, c.company_number)[0].company, c);
  assert(search(all, c.name).some(r => r.company === c), c.name);
}
const states = [...new Set(all.map(c => c.state))];
assert.deepStrictEqual(understand("active companies in gujarat", states), { text: "", state: "Gujarat", status: "Active" });
assert.strictEqual(understand("struck off manthan in Delhi", states).text, "manthan");
// a real company name must never be mistaken for a filter
for (const c of all) for (const n of [c.name, c.old_name].filter(Boolean))
  assert.strictEqual(understand(n, states).text, n, n);
console.log("All tests passed");
