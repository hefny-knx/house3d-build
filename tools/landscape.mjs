// hefny: the landscape round a villa, laid out from the house itself.
//
// Every project has a front yard (narrow: 3-4 m) and a backyard (wide: ~15 m). This makes both as a
// "Landscape" floor of the plan: lawn rooms round the house, the garden pieces as furniture (pool,
// glass pergola, seating, bar, trees, planters, hedges...) and the lighting and sound as lamps and
// devices (bollards and spike lights along it, in-ground uplights, step LEDs, facade wall lights and
// LED, pool lights, tree uplights, four garden speakers, the pergola's TV). All of it is ordinary plan
// data: the editor moves, adds and removes it like anything else, and each lamp links to Home Assistant.

export const LANDSCAPE_ID = 'landscape';
const SIDES = { south: [0, 1], north: [0, -1], east: [1, 0], west: [-1, 0] };
const r3 = (v) => Math.round(v * 1000) / 1000;

const box = (rects) => rects.length && {
  minX: Math.min(...rects.map((r) => r.x)), minZ: Math.min(...rects.map((r) => r.z)),
  maxX: Math.max(...rects.map((r) => r.x + r.w)), maxZ: Math.max(...rects.map((r) => r.z + r.d)),
};
function cut(a, b) {
  const x0 = Math.max(a.x, b.x), x1 = Math.min(a.x + a.w, b.x + b.w);
  const z0 = Math.max(a.z, b.z), z1 = Math.min(a.z + a.d, b.z + b.d);
  if (x0 >= x1 - 1e-6 || z0 >= z1 - 1e-6) return [a];
  const out = [];
  if (z0 > a.z) out.push({ x: a.x, z: a.z, w: a.w, d: z0 - a.z });
  if (z1 < a.z + a.d) out.push({ x: a.x, z: z1, w: a.w, d: a.z + a.d - z1 });
  if (x0 > a.x) out.push({ x: a.x, z: z0, w: x0 - a.x, d: z1 - z0 });
  if (x1 < a.x + a.w) out.push({ x: x1, z: z0, w: a.x + a.w - x1, d: z1 - z0 });
  return out;
}

/**
 * The landscape for a plan (the raw form, as on disk). Returns { level, rooms, furniture, lights }
 * to add to it. opts: front ('south' | 'north' | 'east' | 'west': where the street is),
 * frontDepth (m), backDepth (m), side (m of garden beside the house).
 */
export function makeLandscape(doc, { front = 'south', frontDepth = 4, backDepth = 15, side = 1.5, raise = 0.48, floors = 'all' } = {}) {
  const levels = Array.isArray(doc.levels) && doc.levels.length ? doc.levels : [{ id: 'main' }];
  const house = levels.filter((l) => !l.landscape);
  const firstId = house[0]?.id;
  const onLevel = (r, id) => (r.level ?? firstId) === id;
  const rect = (r) => ({ x: r.rect[0], z: r.rect[1], w: r.rect[2], d: r.rect[3] });
  const houseRooms = doc.rooms.filter((r) => house.some((l) => onLevel(r, l.id)));
  const groundRooms = doc.rooms.filter((r) => onLevel(r, firstId)).map(rect);
  // the garden follows the ground floor (the floors above sit on it)
  const B = box(groundRooms.length ? groundRooms : houseRooms.map(rect));
  const H0 = house[0]?.wallHeight ?? doc.wallHeight ?? 2.6;

  // A frame on the front facade: t along it, f out to the street; the back uses -t, -f.
  const [fx, fz] = SIDES[front] || SIDES.south;
  const [tx, tz] = [fz, -fx].map((v) => v || 0); // local +x for a piece facing f
  const along = fx === 0 ? B.maxX - B.minX : B.maxZ - B.minZ;   // facade length
  const across = fx === 0 ? B.maxZ - B.minZ : B.maxX - B.minX;  // house depth
  const cx = (B.minX + B.maxX) / 2;
  const cz = (B.minZ + B.maxZ) / 2;
  const theta = Math.round((Math.atan2(fx, fz) * 180) / Math.PI);
  const W = along + 2 * side;
  // a point of the front yard (u along the facade from its middle, v out from it) or the backyard
  const at = (yard, u, v) => {
    const s = yard === 'front' ? 1 : -1;
    const d = across / 2 + v;
    return [r3(cx + s * (u * tx + d * fx)), r3(cz + s * (u * tz + d * fz))];
  };
  const rotOf = (yard, local = 0) => {
    let r = theta + local + (yard === 'front' ? 0 : 180);
    r = ((r % 360) + 540) % 360 - 180;
    return r === -180 ? 180 : r;
  };
  // a world rect from a yard rect (u0..u1 along, v0..v1 out)
  const yardRect = (yard, u0, u1, v0, v1) => {
    const [ax, az] = at(yard, u0, v0);
    const [bx, bz] = at(yard, u1, v1);
    return { x: Math.min(ax, bx), z: Math.min(az, bz), w: Math.abs(bx - ax), d: Math.abs(bz - az) };
  };

  // How far out (v, from the house outline) the ground floor's outer wall is at u: 0 where the ground
  // floor reaches the outline, negative under an overhang; null where no ground room is.
  const indoorGround = doc.rooms.filter((r) => onLevel(r, firstId) && !r.outdoor).map(rect);
  const facadeV = (yard, u) => {
    let best = null;
    for (const g of indoorGround) {
      // the room's extent along t and f, in this yard's frame
      const cs = [[g.x, g.z], [g.x + g.w, g.z], [g.x, g.z + g.d], [g.x + g.w, g.z + g.d]].map(([x, z]) => {
        const s = yard === 'front' ? 1 : -1;
        return [s * ((x - cx) * tx + (z - cz) * tz), s * ((x - cx) * fx + (z - cz) * fz) - across / 2];
      });
      const u0 = Math.min(...cs.map((c) => c[0])), u1 = Math.max(...cs.map((c) => c[0]));
      if (u < u0 - 0.01 || u > u1 + 0.01) continue;
      const v = Math.max(...cs.map((c) => c[1]));
      if (best == null || v > best) best = v;
    }
    return best == null ? null : r3(best);
  };

  // The windows of the ground floor on a facade, as u ranges (with the shutter's width round them);
  // a wall light at u moves to the nearest stretch of plain wall.
  const clearOfWindows = (yard, u) => {
    const s = yard === 'front' ? 1 : -1;
    const spans = [];
    for (const o of doc.openings || []) {
      if (o.type !== 'window' || !onLevel(o, firstId)) continue;
      const ends = [o.from, o.to].map(([x, z]) => [s * ((x - cx) * tx + (z - cz) * tz), s * ((x - cx) * fx + (z - cz) * fz) - across / 2]);
      const fv0 = facadeV(yard, (ends[0][0] + ends[1][0]) / 2);
      if (fv0 == null || Math.abs(ends[0][1] - fv0) > 0.15 || Math.abs(ends[1][1] - fv0) > 0.15) continue;
      spans.push([Math.min(ends[0][0], ends[1][0]) - 0.45, Math.max(ends[0][0], ends[1][0]) + 0.45]);
    }
    const hit = spans.find(([a, b]) => u > a && u < b);
    if (!hit) return u;
    const options = [hit[0], hit[1]].filter((c) => !spans.some(([a, b]) => c > a + 1e-6 && c < b - 1e-6) && facadeV(yard, c) != null);
    return options.length ? options.sort((p, q) => Math.abs(p - u) - Math.abs(q - u))[0] : null;
  };

  // the lawns: the two yards, the strips beside the house, and whatever of the house's outline
  // the ground floor does not cover (under an overhang, a courtyard)
  const frontRect = yardRect('front', -W / 2, W / 2, 0, frontDepth);
  const backRect = yardRect('back', -W / 2, W / 2, 0, backDepth);
  const sides = [];
  if (side > 0) {
    for (const sgn of [-1, 1]) {
      const [ax, az] = at('front', sgn * (along / 2), 0);
      const [bx, bz] = at('back', -sgn * (along / 2 + side), 0);
      sides.push({ x: Math.min(ax, bx), z: Math.min(az, bz), w: Math.abs(bx - ax), d: Math.abs(bz - az) });
    }
  }
  let inside = [{ x: B.minX, z: B.minZ, w: B.maxX - B.minX, d: B.maxZ - B.minZ }];
  for (const g of groundRooms) inside = inside.flatMap((p) => cut(p, g));
  inside = inside.filter((p) => p.w > 0.05 && p.d > 0.05);

  const level = { id: LANDSCAPE_ID, name: 'Landscape', landscape: true, front, frontDepth, backDepth, side, raise, ...(floors === 'ground' ? { floors } : {}) };
  const room = (id, name, r, extra = {}) => ({ id, name, rect: [r3(r.x), r3(r.z), r3(r.w), r3(r.d)], floor: 'grass', level: LANDSCAPE_ID, ...extra });
  const rooms = [room('yard.front', 'Front yard', frontRect), room('yard.back', 'Backyard', backRect)];
  [...sides, ...inside].forEach((r, i) => rooms.push(room(`yard.back.${i + 2}`, 'Backyard', r, { partOf: 'yard.back' })));

  const furniture = [];
  const lights = [];
  const order = [];
  const put = (yard, type, u, v, rot = 0, extra = {}) => furniture.push({ type, pos: at(yard, u, v), rot: rotOf(yard, rot), level: LANDSCAPE_ID, ...extra });
  const lamp = (yard, id, name, type, u, v, extra = {}) => {
    const { rot = 0, ...rest } = extra;
    lights.push({ id, name, type, room: yard === 'front' ? 'yard.front' : 'yard.back', pos: at(yard, u, v), rot: rotOf(yard, rot), ...rest });
    order.push({ id, yard, type, d: v + Math.abs(u) * 0.15 }); // for the sequence scenes: from the house outwards
  };
  const spread = (n, w) => Array.from({ length: n }, (_, i) => -w / 2 + (w * (i + 0.5)) / n);
  const upper = house[1];
  // the house stands on a podium "raise" m over the garden (steps up to the front door)
  const floorTop = raise + H0 + 0.3; // where the first floor starts, from the garden

  /* ---------- front yard ---------- */
  // the front door: a door on the ground floor's front wall; none there: one is made in the middle
  let door = null;
  for (const o of doc.openings || []) {
    if (o.type !== 'door' || !onLevel(o, firstId)) continue;
    const mid = [(o.from[0] + o.to[0]) / 2, (o.from[1] + o.to[1]) / 2];
    const u = r3((mid[0] - cx) * tx + (mid[1] - cz) * tz);
    const out = (mid[0] - cx) * fx + (mid[1] - cz) * fz - across / 2;
    const v = facadeV('front', u);
    if (v != null && Math.abs(out - v) < 0.3) { door = { u, v, w: Math.hypot(o.to[0] - o.from[0], o.to[1] - o.from[1]), head: o.head ?? 2.1 }; break; }
  }
  const openings = [];
  if (!door) {
    const v = facadeV('front', 0);
    if (v != null) {
      door = { u: 0, v, w: 1.2, head: 2.3 };
      const a = at('front', -0.6, v);
      const b = at('front', 0.6, v);
      openings.push({ type: 'door', from: a, to: b, head: 2.3, level: firstId });
    }
  }
  const Df = frontDepth;
  const fv = (u) => facadeV('front', u);
  const doorU = door?.u ?? 0;
  const doorV = door?.v ?? 0;
  const steps = Math.max(1, Math.round(raise / 0.16));
  const landing = 1.2;
  const stepsD = steps * 0.32 + landing;
  const stepsW = Math.max(2.4, (door?.w ?? 1) + 1.4);
  const stepsV = doorV + 0.1 + stepsD / 2; // the landing against the wall's outer face
  if (door) {
    put('front', 'entryDoor', doorU, doorV, 0, { width: r3(door.w), height: door.head, raise });
    if (raise > 0.05) {
      put('front', 'porchSteps', doorU, stepsV, 0, { width: r3(stepsW), steps, landing });
      lamp('front', 'front.steps', 'Entrance steps LED', 'stepLed', doorU, stepsV, { length: r3(stepsW), steps, landing, led: 3000 });
    }
  }
  // the boundary: a wall all round the plot, with a door to the path and a car gate to a driveway
  const gates = [[doorU, 1.4, 'door']];
  // a driveway (an outdoor room of the ground floor) reaching the front: the car gate in front of it
  for (const r of doc.rooms.filter((x) => onLevel(x, firstId) && x.outdoor)) {
    const g = rect(r);
    const cs = [[g.x, g.z], [g.x + g.w, g.z], [g.x, g.z + g.d], [g.x + g.w, g.z + g.d]].map(([x, z]) => [(x - cx) * tx + (z - cz) * tz, (x - cx) * fx + (z - cz) * fz - across / 2]);
    if (Math.max(...cs.map((c) => c[1])) < -0.05) continue;
    const u0 = Math.min(...cs.map((c) => c[0])), u1 = Math.max(...cs.map((c) => c[0]));
    gates.push([r3((u0 + u1) / 2), r3(Math.min(5, u1 - u0)), 'car']);
    put('front', 'pavers', r3((u0 + u1) / 2), Df / 2, 0, { size: [r3(u1 - u0), Df] });
  }
  gates.sort((a, b) => a[0] - b[0]);
  const WALL_H = 1.9;
  let from = -W / 2;
  const spans = []; // the wall either side of each gate
  for (const [u, w, kind] of [...gates, [W / 2 + 0.11, 0, 'end']]) {
    const to = u - w / 2;
    if (to - from > 0.2) put('front', 'gardenWall', r3((from + to) / 2), Df - 0.11, 0, { width: r3(to - from), height: WALL_H });
    spans.push(to - from);
    from = u + w / 2;
  }
  gates.forEach(([u, w, kind], i) => {
    if (kind === 'door') { put('front', 'gate', u, Df - 0.11, 0, { width: w, height: 2.1, kind }); return; }
    // the car gate is a device: a tap slides it open behind the longer stretch of wall beside it
    const slide = spans[i] >= spans[i + 1] ? -1 : 1;
    lamp('front', `front.gate${i ? i + 1 : ''}`, 'Car gate', 'slidingGate', u, Df - 0.11, { length: w, height: 1.8, slide });
  });
  // the side walls run the whole plot, front wall to back wall
  const sideLen = Df + across + backDepth;
  for (const sgn of [-1, 1]) {
    const [x, z] = at('front', sgn * (W / 2 - 0.11), Df - sideLen / 2);
    furniture.push({ type: 'gardenWall', pos: [x, z], rot: rotOf('front', 90), level: LANDSCAPE_ID, width: r3(sideLen), height: WALL_H });
  }
  // the path from the steps to the door in the wall
  const pathFrom = door && raise > 0.05 ? stepsV + stepsD / 2 : doorV + 0.1;
  const pathL = Df - 0.22 - pathFrom;
  if (pathL > 0.3) put('front', 'pavers', doorU, pathFrom + pathL / 2, 0, { size: [1.6, r3(pathL)] });
  // the door in the boundary wall: a light either side of it, on the wall
  [-1, 1].forEach((sgn, i) => lamp('front', `front.gatelight${i + 1}`, `Gate light ${i + 1}`, 'garden', doorU + sgn * 1.0, Df - 0.45, { led: 3000 }));
  const busy = (u, half) => gates.some(([g, w]) => Math.abs(u - g) < w / 2 + half + 0.3) || Math.abs(u - doorU) < stepsW / 2 + half + 0.2;
  // planters against the facade either side of the steps, each with an uplight
  const bedW = Math.max(1.2, Math.min(2.6, (along / 2 - Math.abs(doorU) - stepsW / 2 - 0.6) * 0.7));
  const beds = [];
  [-1, 1].forEach((sgn, i) => {
    const u = doorU + sgn * (stepsW / 2 + 0.35 + bedW / 2);
    const v = fv(u);
    if (v == null || Math.abs(u) + bedW / 2 > along / 2 || busy(u, bedW / 2) && Math.abs(u - doorU) > stepsW) return;
    beds.push(u);
    put('front', 'planter', u, v + 0.45, 0, { width: r3(bedW), depth: 0.6, height: 0.5, seed: i });
    lamp('front', `front.planter${i + 1}`, `Planter light ${i + 1}`, 'uplight', u, v + 0.45, { y: 0.52, beam: true, reach: 1.6, intensity: 3, led: 3000 });
  });
  // in-ground uplights washing the facade, all along it
  const nUp = Math.max(2, Math.round(along / 2.6));
  spread(nUp, along - 1).forEach((u0, i) => {
    const u = clearOfWindows('front', u0); // on the wall between windows, not washing a shutter
    const v = u == null ? null : fv(u);
    if (v == null || busy(u, 0.2) || beds.some((b) => Math.abs(u - b) < bedW / 2 + 0.25)) return;
    lamp('front', `front.up${i + 1}`, `Facade uplight ${i + 1}`, 'uplight', r3(u), v + 0.35, { beam: true, reach: floorTop + 0.6, intensity: 6, led: 3000 });
  });
  // wall lights on the facade: either side of the front door, and at both ends
  const dw = (door?.w ?? 1) / 2 + 0.4;
  [[doorU - dw, 1], [doorU + dw, 2], [Math.min(...indoorGround.flatMap((g) => [[g.x, g.z], [g.x + g.w, g.z + g.d]].map(([x, z]) => (x - cx) * tx + (z - cz) * tz))) + 0.8, 3], [Math.max(...indoorGround.flatMap((g) => [[g.x, g.z], [g.x + g.w, g.z + g.d]].map(([x, z]) => (x - cx) * tx + (z - cz) * tz))) - 0.8, 4]].forEach(([u0, n]) => {
    const u = clearOfWindows('front', u0); // never on a window (its shutter would cover the lamp)
    const v = u == null ? null : fv(u);
    if (v != null) lamp('front', `front.wall${n}`, `Facade wall light ${n}`, 'updown', r3(u), v + 0.2, { y: r3(raise + 1.9), led: 3000 });
  });
  // LED line along the facade where the first floor starts (washing the floor above)
  // the facade's own length (where the ground floor's rooms are, not a driveway beside them)
  const us = indoorGround.flatMap((g) => [[g.x, g.z], [g.x + g.w, g.z + g.d]].map(([x, z]) => (x - cx) * tx + (z - cz) * tz));
  const fu0 = Math.min(...us), fu1 = Math.max(...us);
  const ledU = r3((fu0 + fu1) / 2);
  const ledL = r3(Math.min(fu1 - fu0 - 0.8, 14));
  // (only the ground floor on show: along its top, washing down)
  if (upper && floors !== 'ground') lamp('front', 'front.led', 'Facade LED', 'facadeLed', ledU, 0.2, { y: r3(floorTop + 0.1), length: ledL, wash: 1.8, led: 3000 });
  else lamp('front', 'front.led', 'Facade LED', 'facadeLed', ledU, (fv(ledU) ?? 0) + 0.2, { y: r3(raise + H0 - 0.2), length: ledL, wash: 1.6, down: true, led: 3000 });
  // two olive trees at the corners, each with a spike light, and shrubs along the front wall
  [-1, 1].forEach((sgn, i) => {
    const u = sgn * (W / 2 - 1.2);
    if (busy(u, 0.8)) return;
    put('front', 'tree', u, Df / 2, 0, { height: 3.2, kind: 'olive', seed: i });
    lamp('front', `front.spike${i + 1}`, `Tree spike ${i + 1}`, 'spike', u, Df / 2 + 0.9, { rot: 180, tilt: 18, reach: 3.2, led: 3000 });
  });
  for (let u = -W / 2 + 2.4; u < W / 2 - 2.3; u += 1.3) {
    if (busy(u, 0.5)) continue;
    put('front', 'shrub', r3(u), Df - 0.7, 0, { size: 0.7, seed: Math.round(u * 10) });
  }
  // spike lights (حربات) in the bed along the front wall, aimed back at the facade
  spread(4, W - 3).forEach((u, i) => {
    if (busy(u, 0.4)) return;
    lamp('front', `front.bedspike${i + 1}`, `Front spike ${i + 1}`, 'spike', u, Df - 1.3, { rot: 180, tilt: 35, reach: 3, led: 3000 });
  });

  /* ---------- backyard ---------- */
  const Db = backDepth;
  // the terrace along the house
  put('back', 'pavers', 0, 1.6, 0, { size: [r3(W), 3.2] });
  // the glass pergola, open to the garden, with its lounge and TV
  const pw = Math.min(5, W * 0.3);
  const pd = 4;
  const pu = -W / 2 + side + pw / 2 + 0.4;
  const pv = 3.6 + pd / 2;
  put('back', 'pergola', pu, pv, 0, { width: r3(pw), depth: pd, height: 2.7 });
  put('back', 'rug', pu, pv + 0.3, 0, { size: [r3(pw - 1.2), 2.4], color: '#8a7a64' });
  put('back', 'tvStand', pu, pv - pd / 2 + 0.45, 0, { width: 1.6 });
  lamp('back', 'back.tv', 'Pergola TV', 'tv', pu, pv - pd / 2 + 0.45, { length: 1.4 });
  put('back', 'sofa', pu, pv + pd / 2 - 0.75, 180, { width: r3(Math.min(2.6, pw - 1.2)), color: '#d8d1c4' });
  put('back', 'armchair', pu - pw / 2 + 0.75, pv + 0.1, 90, { color: '#d8d1c4' });
  put('back', 'armchair', pu + pw / 2 - 0.75, pv + 0.1, -90, { color: '#d8d1c4' });
  put('back', 'coffeeTable', pu, pv + 0.3, 0, { width: 1.1 });
  lamp('back', 'back.pergola', 'Pergola light', 'linear', pu, pv, { y: 2.55, length: r3(pw - 0.8), led: 2700 });
  lamp('back', 'back.pergola2', 'Pergola light 2', 'linear', pu, pv - pd / 2 + 0.6, { y: 2.55, length: r3(pw - 0.8), led: 2700 });
  lamp('back', 'back.pergola3', 'Pergola light 3', 'linear', pu, pv + pd / 2 - 0.6, { y: 2.55, length: r3(pw - 0.8), led: 2700 });
  lamp('back', 'back.pergolaRing', 'Pergola pendant', 'ring', pu, pv + 0.3, { y: 2.1, top: 2.7, length: 0.9, led: 2700 });
  // the pool, its loungers and lights
  const poolW = Math.min(9, Math.max(5, W * 0.42));
  const poolD = Math.min(4.5, Math.max(3, Db * 0.27));
  const poolU = W / 2 - side - poolW / 2 - 1.2;
  const poolV = Math.max(4.4 + 2.4, Db * 0.55);
  const spaW = Math.min(2.4, poolW * 0.28); // the jacuzzi, at the pool's +u end
  put('back', 'pool', poolU, poolV, 0, { width: r3(poolW), depth: r3(poolD), spa: r3(spaW) });
  const deckV = poolV + poolD / 2 + 0.35 + 1.1;
  put('back', 'deck', poolU, deckV, 0, { size: [r3(poolW + 0.7), 2.2] });
  const nLoung = Math.max(2, Math.min(4, Math.floor(poolW / 1.6)));
  spread(nLoung, poolW - 2.2).forEach((u) => put('back', 'lounger', poolU - 0.6 + u, deckV, 180));
  put('back', 'parasol', poolU + poolW / 2 - 0.6, deckV, 0, { size: 2.4 });
  // pool lights in both long side walls of the pool (facing into the water), the jacuzzi apart
  const mainW = poolW - spaW - 0.15;
  const mainU = poolU - poolW / 2 + mainW / 2;
  const nPool = Math.max(2, Math.round(mainW / 2.4));
  let np = 0;
  for (const [v, rot] of [[poolV - poolD / 2 + 0.06, 0], [poolV + poolD / 2 - 0.06, 180]]) {
    spread(nPool, mainW).forEach((u) => { np++; lamp('back', `back.pool${np}`, `Pool light ${np}`, 'poolLight', r3(mainU + u), r3(v), { rot, led: '#38c8ff' }); });
  }
  lamp('back', 'back.poolLed', 'Pool LED', 'poolLed', poolU, poolV, { length: r3(poolW), depth: r3(poolD), led: '#2fb6ff', hitLength: r3(mainW), hitX: r3(-(poolW - mainW) / 2) });
  lamp('back', 'back.jacuzzi', 'Jacuzzi', 'jacuzzi', r3(poolU + poolW / 2 - spaW / 2), poolV, { length: r3(spaW - 0.15), depth: r3(poolD - 0.1), led: '#7fe8ff', confirm: true });
  // the bar, on the far side from the pergola, by the terrace
  const barU = W / 2 - side - 1.6;
  put('back', 'bar', barU, 4.6, 0, { width: 2.4 });
  lamp('back', 'back.bar', 'Bar light', 'linear', barU, 4.6, { y: 2.3, length: 2.2, led: 2700 });
  // trees along the back wall: palms and round trees, each lit from below
  const nTree = Math.max(3, Math.round(W / 4));
  spread(nTree, W - 2).forEach((u, i) => {
    const palm = i % 2 === 0;
    put('back', palm ? 'palm' : 'tree', u, Db - 1.4, 0, palm ? { height: 5, seed: i } : { height: 4.2, seed: i });
    lamp('back', `back.tree${i + 1}`, `Tree uplight ${i + 1}`, 'uplight', u + 0.45, Db - 1.4 + 0.5, { beam: true, reach: palm ? 5 : 4.2, intensity: 7, led: 3000 });
  });
  put('back', 'hedge', 0, Db - 0.45, 0, { width: r3(W - 0.4), height: 1.2, depth: 0.6 });
  put('back', 'gardenWall', 0, Db - 0.11, 0, { width: r3(W), height: WALL_H });
  // spike lights (حربات) along both sides of the garden, aimed at the side walls
  const nSide = Math.max(2, Math.round((Db - 6) / 3));
  [-1, 1].forEach((sgn, k) => spread(nSide, Db - 6).forEach((v, i) => {
    lamp('back', `back.spike${k * nSide + i + 1}`, `Side spike ${k * nSide + i + 1}`, 'spike', sgn * (W / 2 - 1.1), Db / 2 + 1.2 + v, { rot: sgn * 90, tilt: 30, reach: 2.6, led: 3000 });
    put('back', 'shrub', sgn * (W / 2 - 0.6), Db / 2 + 1.2 + v, 0, { size: 0.9, seed: k * 10 + i });
  }));
  // a stepping-stone path from the terrace to the back, lit by bollards
  const stoneU = pu;
  const stoneV0 = pv + pd / 2 + 0.4;
  const stoneL = Db - 2.4 - stoneV0;
  if (stoneL > 2) {
    put('back', 'steppingStones', stoneU, stoneV0 + stoneL / 2, 0, { length: r3(stoneL), width: 0.6 });
    spread(Math.max(2, Math.round(stoneL / 2.5)), stoneL).forEach((v, i) => lamp('back', `back.bollard${i + 1}`, `Garden bollard ${i + 1}`, 'garden', stoneU + (i % 2 ? 0.7 : -0.7), stoneV0 + stoneL / 2 + v, { led: 3000 }));
  }
  // facade wall lights on the back
  spread(4, along - 1.6).forEach((u0, i) => {
    const u = clearOfWindows('back', u0);
    const v = u == null ? null : facadeV('back', u);
    if (v != null) lamp('back', `back.wall${i + 1}`, `Back wall light ${i + 1}`, 'updown', r3(u), v + 0.2, { y: r3(raise + 1.9), led: 3000 });
  });
  // four garden speakers round the lawn
  [[-W / 2 + 1, 3.6], [W / 2 - 1, 3.6], [-W / 2 + 1, Db - 2.6], [W / 2 - 1, Db - 2.6]].forEach(([u, v], i) =>
    lamp('back', `back.speaker${i + 1}`, `Garden speaker ${i + 1}`, 'speaker', u, v, { style: 'garden', rot: u < 0 ? 90 : -90 }));

  // two scenes that light each yard one lamp after another (0.3 s apart), from the house outwards
  const NOT_LIGHT = ['speaker', 'tv', 'slidingGate', 'jacuzzi'];
  // each kind of lamp comes on together (all the wall lights, then all the uplights...), the kinds
  // one after another in the order they first stand from the house outwards
  const seq = (yard) => {
    const list = order.filter((o) => o.yard === yard && !NOT_LIGHT.includes(o.type)).sort((a, b) => a.d - b.d);
    const kinds = [...new Set(list.map((o) => o.type))];
    return Object.fromEntries(kinds.flatMap((k, step) => list.filter((o) => o.type === k).map((o) => [o.id, { on: true, brightness: 1, step }])));
  };
  const scenes = [
    { id: 'frontyard', name: 'Front yard', icon: 'garden', toggle: true, sequence: 0.25, lights: seq('front') },
    { id: 'backyard', name: 'Backyard', icon: 'poolLight', toggle: true, sequence: 0.25, lights: seq('back') },
  ];

  return { level, rooms, furniture, lights, openings, scenes };
}

/** The plan with its landscape (re)made: the old landscape's rooms, pieces and lamps go first. */
export function withLandscape(doc, opts = {}) {
  const old = (doc.levels || []).find((l) => l.landscape);
  const o = { front: old?.front, frontDepth: old?.frontDepth, backDepth: old?.backDepth, side: old?.side, raise: old?.raise, floors: old?.floors, ...opts };
  for (const k of Object.keys(o)) if (o[k] == null) delete o[k];
  const out = structuredClone(doc);
  if (!Array.isArray(out.levels) || !out.levels.length) {
    out.levels = [{ id: 'ground', name: 'Ground floor' }];
    for (const key of ['rooms', 'furniture', 'openings']) for (const item of out[key] || []) item.level ??= 'ground';
  }
  const gone = old ? new Set(out.rooms.filter((r) => r.level === old.id).map((r) => r.id)) : new Set();
  out.rooms = out.rooms.filter((r) => !gone.has(r.id));
  out.furniture = (out.furniture || []).filter((f) => !old || f.level !== old.id);
  // the lamps of the old landscape keep their links (and names) when one with the same id comes back
  const before = new Map((out.lights || []).filter((l) => gone.has(l.room)).map((l) => [l.id, l]));
  out.lights = (out.lights || []).filter((l) => !gone.has(l.room));
  out.levels = out.levels.filter((l) => !l.landscape);
  out.openings = (out.openings || []).filter((x) => !x.landscape);
  const made = makeLandscape(out, o);
  out.openings.push(...made.openings.map((x) => ({ ...x, landscape: true })));
  out.levels.push(made.level);
  // the yard scenes come again too (the user's other scenes stay)
  out.scenes = [...(out.scenes || []).filter((s) => !made.scenes.some((m) => m.id === s.id)), ...made.scenes];
  out.rooms.push(...made.rooms);
  out.furniture.push(...made.furniture);
  for (const l of made.lights) {
    const was = before.get(l.id);
    out.lights.push(was ? { ...l, name: was.name, ...(was.link ? { link: was.link } : {}), ...(was.watts ? { watts: was.watts } : {}) } : l);
  }
  return out;
}
