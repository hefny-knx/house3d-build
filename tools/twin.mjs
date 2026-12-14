// hefny: Hanakish Villa as a twin-house-sized villa: the ground floor enlarged to 13 x 12 m (its rooms,
// doors, windows, furniture, lamps and ACs moved with it, keeping their distance to the walls they
// stand against), the bank floor (Korba) taken out, and a first floor of the same footprint made in
// its place (hall with the stairs, master suite, two bedrooms, a bathroom, family living).
const r3 = (v) => Math.round(v * 1000) / 1000;

// piecewise-linear map through matching grid lines
const pw = (from, to) => (v) => {
  if (v <= from[0]) return to[0] + (v - from[0]);
  for (let i = 0; i < from.length - 1; i++) {
    if (v <= from[i + 1]) return to[i] + ((v - from[i]) * (to[i + 1] - to[i])) / (from[i + 1] - from[i]);
  }
  const n = from.length - 1;
  return to[n] + (v - from[n]);
};
// inside a span a..b becoming A..B: within 1 m of an end the distance to it is kept
const keep = (a, b, A, B) => (v) => {
  const w = b - a, W = B - A, t = v - a;
  if (w <= 2.05) return A + (t * W) / w;
  if (t <= 1) return A + t;
  if (b - v <= 1) return B - (b - v);
  return A + 1 + ((t - 1) * (W - 2)) / (w - 2);
};

export function twin(plan) {
  const p = structuredClone(plan);
  const ground = p.levels.find((l) => !l.landscape).id;
  const upper = p.levels.find((l) => !l.landscape && l.id !== ground);
  const lv = (x) => x.level ?? ground;

  /* ---------- the ground floor, enlarged ---------- */
  const X = pw([0, 4, 6.4, 10.4, 14], [0, 5, 8, 13, 16.6]);
  const Z = pw([0, 2, 2.2, 3.6, 8.2], [0, 2.9, 3.2, 5, 12]);
  const groundRooms = p.rooms.filter((r) => lv(r) === ground);
  const old = new Map(groundRooms.map((r) => [r.id, [...r.rect]]));
  for (const r of groundRooms) {
    const [x, z, w, d] = r.rect;
    const nx = X(x), nz = Z(z);
    r.rect = [r3(nx), r3(nz), r3(X(x + w) - nx), r3(Z(z + d) - nz)];
  }
  const inRoom = ([x, z]) => groundRooms.find((r) => { const [a, b, w, d] = old.get(r.id); return x >= a - 0.01 && x <= a + w + 0.01 && z >= b - 0.01 && z <= b + d + 0.01; });
  const move = (pos, roomId) => {
    const r = (roomId && groundRooms.find((q) => q.id === roomId)) || inRoom(pos);
    if (!r) return [r3(X(pos[0])), r3(Z(pos[1]))];
    const [a, b, w, d] = old.get(r.id);
    const [A, B, W, D] = r.rect;
    return [r3(keep(a, a + w, A, A + W)(pos[0])), r3(keep(b, b + d, B, B + D)(pos[1]))];
  };
  for (const o of p.openings.filter((o) => lv(o) === ground)) {
    const alongX = o.from[1] === o.to[1];
    const [a, b] = alongX ? [o.from[0], o.to[0]] : [o.from[1], o.to[1]];
    const map = alongX ? X : Z;
    const fixed = alongX ? Z(o.from[1]) : X(o.from[0]);
    let A = map(a), B = map(b);
    if (o.type === 'door') { const c = (A + B) / 2, w = Math.abs(b - a); A = c - w / 2; B = c + w / 2; }
    o.from = alongX ? [r3(A), r3(fixed)] : [r3(fixed), r3(A)];
    o.to = alongX ? [r3(B), r3(fixed)] : [r3(fixed), r3(B)];
  }
  const groundIds = new Set(groundRooms.map((r) => r.id));
  for (const l of p.lights.filter((l) => groundIds.has(l.room))) l.pos = move(l.pos, l.room);
  for (const a of p.acs.filter((a) => groundIds.has(a.room))) a.pos = move(a.pos, a.room);
  for (const f of p.furniture.filter((f) => lv(f) === ground)) f.pos = move(f.pos);
  // the stairs up, along the living room's north wall, climbing west
  p.furniture.push({ type: 'stairs', pos: [6.4, 5.62], rot: 90, width: 1, depth: 2.8, level: ground });

  /* ---------- the bank floor out ---------- */
  const scape = new Set(p.levels.filter((l) => l.landscape).map((l) => l.id));
  const gone = new Set(p.rooms.filter((r) => lv(r) === upper.id).map((r) => r.id));
  p.rooms = p.rooms.filter((r) => !gone.has(r.id));
  const goneLights = new Set(p.lights.filter((l) => gone.has(l.room)).map((l) => l.id));
  const goneAcs = new Set(p.acs.filter((a) => gone.has(a.room)).map((a) => a.id));
  p.lights = p.lights.filter((l) => !goneLights.has(l.id));
  p.acs = p.acs.filter((a) => !goneAcs.has(a.id));
  p.furniture = p.furniture.filter((f) => lv(f) !== upper.id);
  p.openings = p.openings.filter((o) => lv(o) !== upper.id);
  for (const s of p.scenes || []) {
    for (const id of Object.keys(s.lights || {})) if (goneLights.has(id)) delete s.lights[id];
    for (const id of Object.keys(s.acs || {})) if (goneAcs.has(id)) delete s.acs[id];
  }
  for (const l of p.lights) if (goneLights.has(l.poweredBy)) delete l.poweredBy;

  /* ---------- the new first floor, 13 x 12 m ---------- */
  const L = upper.id;
  Object.assign(upper, { name: 'First floor', wallHeight: 3 });
  const room = (id, name, rect, floor, extra = {}) => p.rooms.push({ id, name, rect, floor, level: L, ...extra });
  room('ff.bed3', 'Bedroom 3', [0, 0, 4.6, 4.4], 'oak');
  room('ff.bath2', 'Bathroom', [4.6, 0, 2.6, 2.6], 'tile');
  room('ff.bed4', 'Bedroom 4', [7.2, 0, 5.8, 4.4], 'oak');
  room('ff.hall', 'Hall', [0, 4.4, 13, 2], 'marble');
  room('ff.hall.2', 'Hall', [4.6, 2.6, 2.6, 1.8], 'marble', { partOf: 'ff.hall' });
  room('ff.master', 'Master bedroom', [0, 6.4, 5.2, 5.6], 'walnut');
  room('ff.dress', 'Dressing', [5.2, 6.4, 2.2, 2.4], 'walnut');
  room('ff.mbath', 'Master bath', [5.2, 8.8, 2.2, 3.2], 'marble');
  room('ff.family', 'Family living', [7.4, 6.4, 5.6, 5.6], 'oak');
  const op = (type, from, to, extra = {}) => p.openings.push({ type, from, to, level: L, ...extra });
  op('door', [3.2, 4.4], [4.1, 4.4]);
  op('door', [5.4, 2.6], [6.2, 2.6]);
  op('door', [8, 4.4], [8.9, 4.4]);
  op('door', [1, 6.4], [1.9, 6.4]);
  op('door', [5.2, 7.2], [5.2, 8]);
  op('door', [5.8, 8.8], [6.6, 8.8]);
  op('open', [8, 6.4], [12.4, 6.4]);
  op('window', [1.2, 0], [3.4, 0]);
  op('window', [0, 0.4], [0, 1.8]);
  op('window', [5.4, 0], [6.4, 0], { sill: 1.5, head: 2.2 });
  op('window', [8.6, 0], [11.6, 0]);
  op('window', [13, 0.6], [13, 1.8]);
  op('window', [1, 12], [4.2, 12], { sill: 0.4, head: 2.5 });
  op('window', [0, 8], [0, 10.4]);
  op('window', [5.8, 12], [6.8, 12], { sill: 1.5, head: 2.2 });
  op('window', [8.2, 12], [12.2, 12], { sill: 0.3, head: 2.6 });
  op('window', [13, 7.6], [13, 10.8]);
  op('window', [0, 4.8], [0, 6]);
  op('window', [13, 4.8], [13, 6]);
  const furn = (type, pos, rot = 0, extra = {}) => p.furniture.push({ type, pos, rot, level: L, ...extra });
  // bedroom 3
  furn('bed', [2.3, 1.2], 0, { width: 1.4 }); furn('nightstand', [1.2, 0.3]); furn('nightstand', [3.4, 0.3]);
  furn('wardrobe', [0.35, 3.1], 90, { width: 1.8 }); furn('desk', [4.2, 2.6], -90, { width: 1.2 }); furn('rug', [2.3, 2.4], 0, { size: [1.8, 1.2] });
  // bathroom
  furn('bathtub', [5.9, 0.45]); furn('toilet', [6.9, 1.6], -90); furn('vanity', [4.9, 1.7], 90, { width: 0.9 });
  // bedroom 4
  furn('bed', [10.1, 1.25], 0, { width: 1.6 }); furn('nightstand', [8.9, 0.3]); furn('nightstand', [11.3, 0.3]);
  furn('wardrobe', [12.65, 3.0], -90, { width: 1.8 }); furn('desk', [7.7, 2.8], 90, { width: 1.2 }); furn('rug', [10.1, 2.6], 0, { size: [2, 1.4], color: '#5a4a6b' });
  // hall
  furn('plant', [12.5, 5.4], 0, { height: 1.4 }); furn('sideboard', [10.5, 4.65], 0, { width: 1.6 });
  // master suite
  furn('bed', [2.6, 10.8], 180, { width: 1.8, color: '#8f7b66' }); furn('nightstand', [1.25, 11.7], 180); furn('nightstand', [3.95, 11.7], 180);
  furn('rug', [2.6, 9.3], 0, { size: [2.6, 1.8], color: '#6b5a4a' }); furn('armchair', [4.4, 7.3], -135, { color: '#b69a78' });
  furn('tvStand', [2.6, 6.65], 0, { width: 1.6 }); furn('dresser', [4.9, 9.8], -90, { width: 1.2 });
  furn('wardrobe', [6.3, 6.75], 0, { width: 1.8 }); furn('wardrobe', [7.1, 7.9], -90, { width: 1.4 });
  furn('bathtub', [6.3, 11.55], 180); furn('vanity', [7.1, 10.2], -90, { width: 1 }); furn('toilet', [5.5, 9.5], 90);
  // family living
  furn('sofa', [8.3, 9.2], 90, { width: 2.6, color: '#7d8696' }); furn('armchair', [10.6, 11.2], 180, { color: '#c28a5a' });
  furn('coffeeTable', [10.1, 9.2], 90, { width: 1.2 }); furn('rug', [10.3, 9.2], 90, { size: [3.2, 2.2] });
  furn('tvStand', [12.75, 9.2], -90, { width: 1.8 }); furn('plant', [12.5, 11.5], 0, { height: 1.3 });
  // lamps, a TV each in the master bedroom and the family room, and the ACs
  const lamp = (id, name, type, roomId, pos, extra = {}) => p.lights.push({ id, name, type, room: roomId, pos, rot: 0, ...extra });
  lamp('ff.bed3.ceiling', 'Bedroom 3 ceiling', 'ceiling', 'ff.bed3', [2.3, 2.2]);
  lamp('ff.bed3.bedside', 'Bedroom 3 bedside', 'table', 'ff.bed3', [1.2, 0.3]);
  lamp('ff.bath2.light', 'Bathroom light', 'downlight', 'ff.bath2', [5.9, 1.3]);
  lamp('ff.bath2.mirror', 'Bathroom mirror', 'mirror', 'ff.bath2', [4.6, 1.7], { length: 0.8, y: 1.9 });
  lamp('ff.bed4.ceiling', 'Bedroom 4 ceiling', 'ceiling', 'ff.bed4', [10.1, 2.2]);
  lamp('ff.bed4.desk', 'Bedroom 4 desk', 'table', 'ff.bed4', [7.7, 2.5]);
  lamp('ff.hall.spots1', 'Hall spots 1', 'downlight', 'ff.hall', [2, 5.4]);
  lamp('ff.hall.spots2', 'Hall spots 2', 'downlight', 'ff.hall', [6.5, 5.4]);
  lamp('ff.hall.spots3', 'Hall spots 3', 'downlight', 'ff.hall', [11, 5.4]);
  lamp('ff.master.chandelier', 'Master chandelier', 'chandelier', 'ff.master', [2.6, 9.4]);
  lamp('ff.master.sconce1', 'Master sconce left', 'sconce', 'ff.master', [1.2, 12]);
  lamp('ff.master.sconce2', 'Master sconce right', 'sconce', 'ff.master', [4, 12]);
  lamp('ff.master.cove', 'Master cove', 'cove', 'ff.master', [2.6, 6.45], { length: 4.6 });
  lamp('ff.master.tv', 'Master TV', 'tv', 'ff.master', [2.6, 6.65], { length: 1.4 });
  lamp('ff.dress.light', 'Dressing light', 'downlight', 'ff.dress', [6.3, 7.6]);
  lamp('ff.mbath.light', 'Master bath light', 'downlight', 'ff.mbath', [6.3, 10.4]);
  lamp('ff.mbath.mirror', 'Master bath mirror', 'mirror', 'ff.mbath', [7.4, 10.2], { length: 0.9, y: 1.9 });
  lamp('ff.family.ceiling', 'Family ceiling', 'ceiling', 'ff.family', [10.2, 9.2]);
  lamp('ff.family.spots', 'Family spots', 'spots', 'ff.family', [10.2, 7.2]);
  lamp('ff.family.floor', 'Family floor lamp', 'floor', 'ff.family', [12.4, 10.6]);
  lamp('ff.family.tv', 'Family TV', 'tv', 'ff.family', [12.75, 9.2], { length: 1.5, rot: -90 });
  const ac = (id, name, roomId, wall, pos) => p.acs.push({ id, name, room: roomId, wall, pos });
  ac('ff.bed3.ac', 'Bedroom 3 AC', 'ff.bed3', 'north', [2.3, 0]);
  ac('ff.bed4.ac', 'Bedroom 4 AC', 'ff.bed4', 'north', [10.1, 0]);
  ac('ff.master.ac', 'Master AC', 'ff.master', 'west', [0, 9.4]);
  ac('ff.family.ac', 'Family AC', 'ff.family', 'east', [13, 7.1]);
  void scape;
  return p;
}
