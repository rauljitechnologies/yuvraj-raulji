const $ = id => document.getElementById(id), err = $('err');
let T, Hull;
try {
  T = await import('three');
  ({ ConvexGeometry: Hull } = await import('three/addons/geometries/ConvexGeometry.js'));
} catch (e) { err.textContent = 'The 3D library did not load. Check your connection and reload the page.'; throw e; }
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const V = (...a) => new T.Vector3(...a);

/* ---------- materials and helpers ---------- */
const mat = (color, roughness = .5, metalness = 0, more = {}) => new T.MeshPhysicalMaterial({ color, roughness, metalness, ...more });
const put = (g, geo, m, p = [0, 0, 0], r = [0, 0, 0]) => {
  const o = new T.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); o.castShadow = o.receiveShadow = true; g.add(o); return o;
};
const cyl = (a, b, h, n = 64) => new T.CylinderGeometry(a, b, h, n);
const lathe = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 96);
const H = Math.PI / 2;

/* ---------- metals, stones and a brilliant cut ---------- */
const METALS = [['Yellow gold', '#f6c566', 0], ['Rose gold', '#eda98c', 1500], ['White gold', '#dfdedb', 4000]];
const STONES = [['Diamond', '#fdfeff', 0], ['Ruby', '#e3123c', -9000], ['Emerald', '#12b26b', -6000], ['Sapphire', '#2350e6', -7500]];
const ringOf = (n, rad, y, off = 0) => Array.from({ length: n }, (_, i) => { const a = (i + off) / n * Math.PI * 2; return V(Math.cos(a) * rad, y, Math.sin(a) * rad); });
/* A round brilliant, 1 wide, table up (+y): 57 polished faces at the angles cutters use, and a thin girdle.
   Each face is a plane (normal, distance), which is also what the stone's shader traces light against. */
const RAD = Math.PI / 180, faces = [new T.Vector4(0, 1, 0, .165)], few = [new T.Vector4(0, 1, 0, .165)];
const facet = (to, n, off, angle, up, rad, y) => { for (let i = 0; i < n; i++) { const a = (i + off) / n * Math.PI * 2, v = V(Math.cos(a) * Math.sin(angle * RAD), up * Math.cos(angle * RAD), Math.sin(a) * Math.sin(angle * RAD)); to.push(new T.Vector4(v.x, v.y, v.z, v.x * Math.cos(a) * rad + v.z * Math.sin(a) * rad + v.y * y)); } };
facet(faces, 8, 0, 34.5, 1, .492, .012); facet(faces, 8, .5, 21, 1, .282, .165); facet(faces, 16, .5, 41, 1, .5, .012);
facet(faces, 8, 0, 40.8, -1, .492, -.012); facet(faces, 16, .5, 42.3, -1, .5, -.012);
facet(few, 8, 0, 36, 1, .485, .012); facet(few, 8, 0, 41, -1, .485, -.012); // the single cut: 17 faces, what cutters give very small stones
const sides = []; for (let i = 0; i < 32; i++) { const a = (i + .5) / 32 * Math.PI * 2; sides.push(new T.Vector4(Math.cos(a), 0, Math.sin(a), .497)); }
const carve = faces => { // corners are where three planes meet and no other plane cuts them off
  const all = [...faces, ...sides], pts = [], seen = new Set(), c = V(), x = V(), t = V();
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { c.crossVectors(all[i], all[j]); if (c.lengthSq() < 1e-6) continue;
    for (let k = j + 1; k < all.length; k++) { const d = c.dot(all[k]); if (Math.abs(d) < 1e-5) continue;
      x.copy(c).multiplyScalar(all[k].w).add(t.crossVectors(all[j], all[k]).multiplyScalar(all[i].w)).add(t.crossVectors(all[k], all[i]).multiplyScalar(all[j].w)).divideScalar(d);
      if (x.lengthSq() > .3 || all.some(p => p.x * x.x + p.y * x.y + p.z * x.z > p.w + 1e-5)) continue;
      const id = x.toArray().map(n => Math.round(n * 2e3)).join(); if (!seen.has(id)) { seen.add(id); pts.push(x.clone()); } } }
  return new Hull(pts);
};
const cut = carve(faces), tiny = carve(few);

/* Light goes into a stone, bounces between its faces and leaves, a little differently for red, green and blue. This follows it. */
const room = { value: null }, cutFaces = faces;
const gemMat = (c, bounces = 4, faces, tint = { value: new T.Color(c) }, lift = 1) => {
  if (!faces) { const m = gemMat(c, bounces, cutFaces, tint); m.small = gemMat(c, 3, few, tint, 1.6); return m; } // the small stones share the big one's colour
  const m = new T.ShaderMaterial({
    defines: { FACES: faces.length, BOUNCES: bounces },
    uniforms: { P: { value: faces }, room, tint, lift: { value: lift } },
    vertexShader: `
      varying vec3 vP, vE; varying vec3 vN; varying vec3 vA, vB, vC;
      void main() {
        mat4 M = modelMatrix;
        #ifdef USE_INSTANCING
          M = M * instanceMatrix;
        #endif
        vP = position; vN = normal; vE = (inverse(M) * vec4(cameraPosition, 1.)).xyz;
        vA = M[0].xyz; vB = M[1].xyz; vC = M[2].xyz;
        gl_Position = projectionMatrix * viewMatrix * M * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform vec4 P[FACES]; uniform samplerCube room; uniform vec3 tint; uniform float lift;
      varying vec3 vP, vE, vN, vA, vB, vC;
      vec3 look(vec3 d) { return textureCube(room, normalize(mat3(vA, vB, vC) * d)).rgb; }
      float mirror(float c) { return .172 + .828 * pow(1. - clamp(c, 0., 1.), 5.); }
      void main() {
        vec3 n = normalize(vN), v = normalize(vP - vE), soak = -log(clamp(tint, .01, .998)) * .62;
        float f = mirror(-dot(v, n)), far = 0., left = 1. - f;
        vec3 sum = look(reflect(v, n)) * f, o = vP, d = refract(v, n, 1. / 2.42);
        for (int b = 0; b < BOUNCES; b++) {
          float t = 9.; vec3 h = vec3(0., 1., 0.);
          for (int i = 0; i < FACES; i++) { float a = dot(P[i].xyz, d); if (a > 1e-4) { float s = (P[i].w - dot(P[i].xyz, o)) / a; if (s < t) { t = s; h = P[i].xyz; } } }
          t = max(t, 0.); o += d * t; far += t;
          vec3 g = refract(d, -h, 2.42);
          if (dot(g, g) > 0.) {
            float k = mirror(dot(g, h)); vec3 rr = refract(d, -h, 2.36), bb = refract(d, -h, 2.49); if (dot(bb, bb) == 0.) bb = g;
            sum += left * (1. - k) * exp(-soak * far) * vec3(look(rr).r, look(g).g, look(bb).b); left *= k;
          }
          d = reflect(d, h);
        }
        gl_FragColor = vec4((sum + left * exp(-soak * far) * look(d) * .7) * lift + tint * (lift - 1.) * .16, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  m.color = tint.value; return m;
};
const white = gemMat('#fdfeff'), pearl = mat('#f6e9dc', .2, 0, { clearcoat: .6, clearcoatRoughness: .1, iridescence: .35, iridescenceIOR: 1.6, sheen: 1, sheenColor: '#ffe3dc', sheenRoughness: .4 });
const many = (g, geo, m, list) => { // list: [position, direction the top faces, size]
  if (geo === cut && list[0][2] < .2) { geo = tiny; m = m.small; }
  const o = new T.InstancedMesh(geo, m, list.length), d = new T.Object3D();
  list.forEach(([p, n, k], i) => { d.position.copy(p); d.quaternion.setFromUnitVectors(V(0, 1, 0), n.clone().normalize()); d.scale.setScalar(k); d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
  o.castShadow = o.receiveShadow = true; g.add(o); return o;
};
const ball = new T.SphereGeometry(.5, 24, 16), link = new T.TorusGeometry(.5, .13, 10, 24), Z = V(0, 0, 1);
const chain = (g, m, curve, n, k) => { // links turned a quarter, one after another
  const o = new T.InstancedMesh(link, m, n), d = new T.Object3D(), q = new T.Quaternion();
  for (let i = 0; i < n; i++) { const t = curve.getPointAt(i / (n - 1)), u = curve.getTangentAt(i / (n - 1)); d.position.copy(t); d.quaternion.setFromUnitVectors(V(1, 0, 0), u).multiply(q.setFromAxisAngle(V(1, 0, 0), i % 2 ? H : 0)); d.scale.set(k * 1.25, k * .85, k); d.updateMatrix(); o.setMatrixAt(i, d.matrix); }
  o.castShadow = true; g.add(o);
};
const halo = (n, rad, z, k, c = V(0, 0, 0)) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [V(Math.cos(a) * rad, Math.sin(a) * rad, z).add(c), Z, k]; });

/* ---------- the five pieces; `m` is the metal, `s` the main stone ---------- */
const build = {
  ring(g, m, s) {
    put(g, new T.TorusGeometry(.72, .065, 32, 128), m, [0, -.32, 0]).scale.z = 1.35;
    put(g, cut, s, [0, .78, 0]).scale.setScalar(.84);
    put(g, lathe([[.07, .36], [.12, .42], [.3, .66], [.33, .66], [.17, .4], [.1, .34]]), m);
    put(g, new T.TorusGeometry(.33, .028, 16, 64), m, [0, .67, 0], [H, 0, 0]);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; put(g, new T.CapsuleGeometry(.03, .28, 6, 12), m, [Math.cos(a) * .4, .74, Math.sin(a) * .4], [Math.sin(a) * .25, 0, -Math.cos(a) * .25]); }
    const l = []; for (const d of [-1, 1]) for (let i = 0; i < 7; i++) { const a = H + d * (.3 + i * .145), n = V(Math.cos(a), Math.sin(a), 0); l.push([n.clone().multiplyScalar(.785).add(V(0, -.32, 0)), n, .115]); }
    many(g, cut, white, l);
  },
  necklace(g, m, s) {
    const c = new T.CatmullRomCurve3([V(-.72, 1.05, -.35), V(-.86, .55, -.12), V(-.6, .02, .05), V(0, -.3, .1), V(.6, .02, .05), V(.86, .55, -.12), V(.72, 1.05, -.35), V(0, 1.24, -.62)], true);
    chain(g, m, c, 104, .075);
    put(g, new T.TorusGeometry(.07, .022, 12, 32), m, [0, -.33, .1], [0, H, 0]);
    put(g, cyl(.33, .28, .07), m, [0, -.74, .07], [H, 0, 0]);
    put(g, cut, s, [0, -.74, .16], [H, 0, 0]).scale.setScalar(.5);
    many(g, cut, white, halo(18, .32, .12, .12, V(0, -.74, 0)));
    const l = []; for (const d of [-1, 1]) for (let i = 1; i < 6; i++) { const t = c.getPointAt(.5), x = d * i * .125; l.push([V(x, -.3 + x * x * .72, .15), Z, .13 - i * .008]); }
    many(g, cut, white, l);
  },
  jhumka(g, m, s) {
    for (const x of [-.56, .56]) {
      const e = new T.Group(); e.position.x = x; g.add(e);
      put(e, cyl(.25, .22, .06), m, [0, .72, 0], [H, 0, 0]);
      put(e, cut, s, [0, .72, .07], [H, 0, 0]).scale.setScalar(.34);
      many(e, cut, white, halo(14, .225, .045, .09, V(0, .72, 0)));
      put(e, new T.TorusGeometry(.06, .018, 12, 24), m, [0, .42, 0], [0, H, 0]);
      const dome = put(e, lathe([[.03, .36], [.07, .33], [.06, .28], [.14, .25], [.28, .14], [.37, -.02], [.4, -.2], [.44, -.24], [.44, -.29], [.4, -.3], [.36, -.2], [.33, -.02], [.24, .1], [.1, .2], [0, .22]]), m); dome.material.side = T.DoubleSide;
      const at = (n, rad, y, k, out = .0) => ringOf(n, rad, y).map(p => [p, V(p.x, out, p.z), k]);
      many(e, ball, m, at(30, .405, -.15, .045)); many(e, ball, m, at(22, .3, .12, .045));
      many(e, cut, s, at(10, .385, -.045, .12, .18).map(a => a));
      many(e, ball, pearl, ringOf(16, .4, -.38).map(p => [p, V(0, 1, 0), .125]));
      put(e, cyl(.012, .012, .5, 8), m, [0, -.1, 0]); put(e, ball, pearl, [0, -.47, 0]).scale.setScalar(.2);
    }
  },
  kada(g, m, s) {
    const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, f = v => Math.sign(v) * Math.abs(v) ** .6; p.push([.9 + f(Math.cos(a)) * .055, f(Math.sin(a)) * .24]); }
    put(g, lathe(p), m); for (const y of [-.23, .23]) put(g, new T.TorusGeometry(.95, .035, 16, 128), m, [0, y, 0], [H, 0, 0]);
    const big = [], small = [];
    ringOf(14, .97, 0).forEach(q => big.push([q, V(q.x, 0, q.z), .27]));
    ringOf(14, .965, 0, .5).forEach(q => { for (const y of [-.1, .1]) small.push([V(q.x, y, q.z), V(q.x, 0, q.z), .125]); });
    many(g, cut, s, big); many(g, cut, white, small);
    for (const y of [-.235, .235]) many(g, ball, m, ringOf(72, .985, y).map(q => [q, V(0, 1, 0), .05]));
  },
  tikka(g, m, s) {
    chain(g, m, new T.LineCurve3(V(0, 1.15, 0), V(0, .42, 0)), 13, .1);
    put(g, new T.TorusGeometry(.1, .025, 12, 32), m, [0, 1.22, 0]);
    put(g, cyl(.5, .42, .09), m, [0, -.1, 0], [H, 0, 0]);
    put(g, cut, s, [0, -.1, .12], [H, 0, 0]).scale.setScalar(.48);
    many(g, cut, white, halo(16, .29, .06, .12, V(0, -.1, 0)));
    many(g, cut, s, halo(16, .42, .055, .13, V(0, -.1, 0)));
    many(g, ball, m, halo(44, .51, .02, .055, V(0, -.1, 0)));
    const l = [], w = []; for (let i = -3; i <= 3; i++) { const x = Math.sin(i * .3) * .54, y = -.1 - Math.cos(i * .3) * .54, d = .24 - Math.abs(i) * .035; put(g, cyl(.012, .012, d, 8), m, [x, y - d / 2, 0]); l.push([V(x, y - d - .05, 0), Z, .14]); w.push([V(x, y - .03, 0), Z, .06]); }
    many(g, ball, pearl, l); many(g, ball, m, w);
  },
};

build.halo = (g, m, s) => {
  put(g, new T.TorusGeometry(.72, .06, 32, 128), m, [0, -.32, 0]).scale.z = 1.3;
  put(g, cyl(.43, .2, .2), m, [0, .6, 0]); put(g, cut, s, [0, .76, 0]).scale.setScalar(.6);
  many(g, cut, white, ringOf(16, .39, .72).map(p => [p, V(0, 1, 0), .15]));
};
build.studs = (g, m, s) => { for (const x of [-.55, .55]) {
  const c = V(x, 0, 0); put(g, cyl(.44, .3, .14), m, [x, 0, 0], [H, 0, 0]); put(g, cyl(.03, .03, .5, 12), m, [x, 0, -.3], [H, 0, 0]);
  put(g, cut, s, [x, 0, .15], [H, 0, 0]).scale.setScalar(.56); many(g, cut, white, halo(14, .375, .09, .155, c));
} };
build.slim = (g, m, s) => {
  for (const [y, k] of [[-.13, s], [.13, white]]) { put(g, new T.TorusGeometry(.95, .075, 20, 160), m, [0, y, 0], [H, 0, 0]); many(g, cut, k, ringOf(44, 1.01, y).map(q => [q, V(q.x, 0, q.z), .115])); }
};
build.band = (g, m, s) => {
  put(g, new T.TorusGeometry(.8, .09, 32, 128), m).scale.z = 1.5;
  const l = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, n = V(Math.cos(a), Math.sin(a), 0); return [n.clone().multiplyScalar(.9), n, .21]; });
  many(g, cut, s, l.filter((_, i) => i % 2)); many(g, cut, white, l.filter((_, i) => !(i % 2)));
};
const loop = () => new T.CatmullRomCurve3([V(-.72, 1.05, -.35), V(-.86, .5, -.12), V(-.62, -.1, .05), V(0, -.5, .1), V(.62, -.1, .05), V(.86, .5, -.12), V(.72, 1.05, -.35), V(0, 1.24, -.62)], true);
build.strand = (g, m, s) => {
  const c = loop(); many(g, ball, pearl, Array.from({ length: 46 }, (_, i) => { const p = c.getPointAt(i / 46); return [p, Z, .105 + Math.max(0, .5 - p.y) * .035]; }));
  put(g, cyl(.16, .13, .06), m, [0, -.72, .1], [H, 0, 0]); put(g, cut, s, [0, -.72, .17], [H, 0, 0]).scale.setScalar(.27); many(g, cut, white, halo(12, .165, .14, .08, V(0, -.72, 0)));
};
build.drops = (g, m, s) => { for (const x of [-.45, .45]) {
  put(g, cut, white, [x, .85, .05], [H, 0, 0]).scale.setScalar(.26); put(g, cyl(.14, .1, .05), m, [x, .85, 0], [H, 0, 0]);
  chain(g, m, new T.LineCurve3(V(x, .7, 0), V(x, .16, 0)), 11, .075);
  const e = put(g, cut, s, [x, -.3, .07], [H, 0, 0]); e.scale.set(.5, .5, .74); put(g, cyl(.27, .22, .06), m, [x, -.3, 0], [H, 0, 0]).scale.z = 1.45;
  many(g, cut, white, Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return [V(x + Math.cos(a) * .315, -.3 + Math.sin(a) * .435, .05), Z, .11]; }));
} };
build.mangal = (g, m, s) => {
  const c = loop(), bead = mat('#141214', .25, 0, { clearcoat: 1 }), a = [], b = [];
  for (let i = 0; i < 84; i++) (i % 6 ? a : b).push([c.getPointAt(i / 84), Z, i % 6 ? .062 : .078]);
  many(g, ball, bead, a); many(g, ball, m, b);
  for (const x of [-.17, .17]) { put(g, new T.SphereGeometry(.17, 32, 16, 0, 6.3, 0, H), m, [x, -.66, .06], [H, 0, 0]).scale.y = .6; put(g, cut, s, [x, -.66, .17], [H, 0, 0]).scale.setScalar(.13); }
  many(g, ball, m, [-.17, .17].flatMap(x => halo(16, .175, .06, .05, V(x, -.66, 0))));
};
const ITEMS = [
  ['ring', 'Solitaire ring', 'Rings', 84500, '#5c0f26', [0, 0], 'One round stone held high, with small diamonds down both shoulders.', -.45, .5],
  ['jhumka', 'Pearl jhumka', 'Earrings', 68900, '#efc4b8', [0, 1], 'Domed bells with a stone band, finished with a row of hanging pearls.', -.3, .06],
  ['necklace', 'Halo necklace', 'Necklaces', 126000, '#f3d3c9', [0, 2], 'A fine linked chain with a round centre stone inside a ring of diamonds.', .25, .05],
  ['kada', 'Stone kada', 'Bangles', 158000, '#43142f', [0, 1], 'A solid round bangle with large stones all the way round and beaded edges.', -.2, .5],
  ['tikka', 'Maang tikka', 'Hair', 42500, '#d99c90', [1, 2], 'A round centre on a short chain, edged with beads and seven pearl drops.', -.3, .04],
  ['halo', 'Halo ring', 'Rings', 72000, '#43142f', [2, 3], 'A round stone inside a close ring of sixteen small diamonds.', .5, .6],
  ['studs', 'Halo studs', 'Earrings', 54000, '#5c0f26', [2, 0], 'Round everyday studs, each stone framed by small diamonds.', -.35, .08],
  ['slim', 'Slim bangle pair', 'Bangles', 96000, '#efc4b8', [0, 0], 'Two thin bangles worn together, one with colour and one with diamonds.', .2, .5],
  ['mangal', 'Twin mangalsutra', 'Necklaces', 58500, '#43142f', [0, 0], 'Black beads spaced with gold, and two small domes set with a stone each.', .2, .05, 'New'],
  ['band', 'Eternity band', 'Rings', 61500, '#d99c90', [2, 0], 'Small stones and diamonds in turn, all the way round the finger.', .7, .3],
  ['drops', 'Oval drop earrings', 'Earrings', 87500, '#f3d3c9', [1, 1], 'An oval stone framed in diamonds, hanging on a short moving chain.', -.3, .05, 'New'],
  ['strand', 'Pearl strand', 'Necklaces', 74000, '#5c0f26', [0, 2], 'Round pearls that grow towards the front, with a small jewelled pendant.', .2, .05],
].map(([id, name, cat, price, bg, pick, text, turn, tilt, tag], n) => ({ id, tag: tag || (n < 2 ? 'Bestseller' : ''), sku: 'JH-' + cat.slice(0, 2).toUpperCase() + '-' + (1042 + n * 37), grams: Math.round(price * .0005) / 10, name, cat, price, bg, pick, text, turn, tilt, slug: name.toLowerCase().replace(/ /g, '-') }));
const money = n => '₹' + n.toLocaleString('en-IN');
const cost = (i, [a, b]) => ITEMS[i].price + METALS[a][2] + STONES[b][2];
function split(i, pick) { // the parts always add up to the price shown
  const all = cost(i, pick), gst = Math.round(all * 3 / 103), making = Math.round((all - gst) * .12), gold = Math.round(ITEMS[i].grams * 9000) + METALS[pick[0]][2];
  return [[`18K ${METALS[pick[0]][0].toLowerCase()}, ${ITEMS[i].grams} g`, gold], ['Stones', all - gst - making - gold], ['Making charges', making], ['GST, 3%', gst], ['Total', all]];
}
const rowsOf = list => list.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }); };
const NO_PHOTO = ['tikka'], photo = t => NO_PHOTO.includes(t.id) ? '' : `<img src="/3d-store/img/${t.id}.webp" width="720" height="900" loading="lazy" alt="" draggable="false">`;
const N = ITEMS.length;
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 11.500 19 15 12 20Z"/></svg>';

/* ---------- one canvas over the whole page: 1 unit is 100px at the page's surface, so a piece can sit on any element ---------- */
let R; try { R = new T.WebGLRenderer({ canvas: $('c'), antialias: true, alpha: true }); }
catch (e) { err.textContent = 'This browser cannot show 3D. Try a recent Chrome, Edge, Safari or Firefox.'; throw e; }
let sharp = Math.min(devicePixelRatio, innerWidth < 760 ? 1.75 : 1.5); R.setPixelRatio(sharp); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .95;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .5, 200);
/* the photo studio: a dark room, soft boxes above and at the sides, thin strips for the long highlights on metal */
const studio = new T.Scene(), glow = (w, h, x, y, z, k, c = '#fff') => { const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); o.position.set(x, y, z); o.lookAt(0, 0, 0); studio.add(o); };
const walls = new T.SphereGeometry(30, 48, 32), wc = [], wp = walls.attributes.position; for (let i = 0; i < wp.count; i++) { const y = wp.getY(i) / 30, k = .07 + .3 * Math.max(0, y) ** 1.5 + .12 * Math.max(0, -y) ** 2; wc.push(k, k * .96, k * .92); }
walls.setAttribute('color', new T.Float32BufferAttribute(wc, 3)); studio.add(new T.Mesh(walls, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
glow(13, 9, -3, 14, 5, 5.5); glow(5, 15, -15, 3, 6, 6.5, '#fff6ea'); glow(4, 14, 15, 2, 4, 4.5, '#eef4ff'); glow(16, 2, 0, -12, 8, 1.6, '#ffe9cf');
glow(1.4, 12, -6, 5, 15, 7); glow(1.4, 9, 8, 7, 13, 6); glow(9, 3, 2, 9, 15, 3.2); glow(3, 12, -10, 2, -12, 5); glow(3, 12, 11, 4, -11, 5);
for (let i = 0; i < 16; i++) { const a = i * 2.4, y = 3 + (i * 37 % 11); glow(.9, .9, Math.cos(a) * 12, y, Math.sin(a) * 12, 16); }
const cube = new T.WebGLCubeRenderTarget(512, { type: T.HalfFloatType }); { const q = R.toneMapping; R.toneMapping = T.NoToneMapping; new T.CubeCamera(.1, 60, cube).update(R, studio); R.toneMapping = q; } room.value = cube.texture;
scene.environment = new T.PMREMGenerator(R).fromScene(studio, .01).texture; scene.environmentIntensity = .95;
const sun = new T.DirectionalLight('#fff3e0', 1.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 9; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.position.set(-3.2, 5.5, 20); scene.add(sun, sun.target);
const wall = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: .24, depthWrite: false })); wall.position.z = -2; wall.receiveShadow = true; scene.add(wall);
const views = []; // every piece on the page: the element it belongs to, and how far out it is
function piece(el, i, fit, pick = ITEMS[i].pick) {
  const g = new T.Group(), m = mat(METALS[0][1], .13, 1), s = gemMat(STONES[0][1]);
  build[ITEMS[i].id](g, m, s); scene.add(g);
  const v = { el, i, g, m, s, fit, o: 0, v: 0, to: 0, inside: 1, ry: ITEMS[i].turn, rx: 0, held: 0, pick: [...pick] }; paint(v); views.push(v); return v;
}
const framed = v => { if (v.el.querySelector('img')) { v.inside = .2; v.peak = 1.3; } return v; }; // starts inside the photo and steps out of it
const paint = v => { v.m.color.set(METALS[v.pick[0]][1]); v.s.color.set(STONES[v.pick[1]][1]); };
const drop = v => { scene.remove(v.g); v.g.traverse(o => o.isInstancedMesh && o.dispose()); v.m.dispose(); v.s.dispose(); v.s.small.dispose(); views.splice(views.indexOf(v), 1); };

/* ---------- shop ---------- */
$('grid').innerHTML = ITEMS.map((t, i) => `<li data-i="${i}"><a href="#${t.slug}" draggable="false"><span class="tile" data-stage style="background:${t.bg}">${photo(t)}${t.tag ? `<span class="tag">${t.tag}</span>` : ''}</span><h3>${t.name}</h3></a><button class="heart" data-heart="${i}" aria-pressed="false" aria-label="Save ${t.name}">${HEART}</button><div class="meta">18K, ${t.grams} g, ${STONES[t.pick[1]][0].toLowerCase()}</div><div class="row"><b>${money(cost(i, t.pick))}</b><button data-add="${i}" aria-label="Add ${t.name} to bag">Add</button></div></li>`).join('');
const lis = [...$('grid').children], cards = lis.map((li, i) => { const v = framed(piece(li.querySelector('.tile'), i, .8)); li.onpointerenter = e => { if (e.pointerType === 'mouse') hover = v; }; li.onpointerleave = () => { if (hover === v) hover = null; }; return v; });
let hover = null, cat = 'All';
let saved = [];
const cats = ['All', ...new Set(ITEMS.map(t => t.cat)), 'Saved'];
function filter(c = cat) {
  cat = c; const q = $('q').value.trim().toLowerCase(); let n = 0;
  [...$('cats').children].forEach((x, j) => { x.setAttribute('aria-pressed', cats[j] === cat); if (cats[j] === 'Saved') x.textContent = `Saved (${saved.length})`; });
  lis.forEach((li, i) => { const t = ITEMS[i], words = `${t.name} ${t.cat} ${t.text} ${METALS[t.pick[0]][0]} ${STONES[t.pick[1]][0]}`.toLowerCase(); li.hidden = !((cat === 'All' || t.cat === cat || cat === 'Saved' && saved.includes(t.id)) && q.split(/\s+/).every(w => words.includes(w))); n += !li.hidden; li.querySelector('.heart').setAttribute('aria-pressed', saved.includes(t.id)); });
  $('none').hidden = n > 0; $('grid').classList.toggle('mosaic', n === N);
}
$('cats').innerHTML = cats.map(c => `<button>${c}</button>`).join(''); [...$('cats').children].forEach((b, k) => b.onclick = () => filter(cats[k]));
$('fcats').innerHTML = cats.slice(1, 5).map(c => `<button>${c}</button>`).join(''); [...$('fcats').children].forEach((b, k) => b.onclick = () => { if (big) shut(); filter(cats[k + 1]); $('shop').scrollIntoView(); });
document.querySelectorAll('#cat4 button').forEach(b => b.onclick = () => { filter(b.dataset.cat); $('shop').scrollIntoView(); });
$('q').oninput = () => { if (big) shut(); filter('All'); $('shop').scrollIntoView({ behavior: 'instant' }); };
$('sort').onchange = e => { const d = +e.target.value; [...lis].sort((a, b) => d ? d * (cost(+a.dataset.i, ITEMS[a.dataset.i].pick) - cost(+b.dataset.i, ITEMS[b.dataset.i].pick)) : a.dataset.i - b.dataset.i).forEach(li => $('grid').append(li)); };
$('grid').onclick = e => { const w = e.target.closest('[data-heart]'); if (w) { const id = ITEMS[w.dataset.heart].id; saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]; filter(); return; } const b = e.target.closest('[data-add]'); if (b) { const i = +b.dataset.add; add(i, ITEMS[i].pick, '', b); cards[i].v += 4; } };

/* ---------- metal and stone choices, used in the band and in the product view ---------- */
function options(box, v, done) {
  box.innerHTML = [METALS, STONES].map((list, k) => `<div class="opt"><span></span><div class="sw" role="group" aria-label="${k ? 'Stone' : 'Metal'}">${list.map(([n, c]) => `<button aria-label="${n}" title="${n}"><i style="background:${c}"></i></button>`).join('')}</div></div>`).join('');
  const show = () => { [...box.children].forEach((r, k) => { r.firstChild.textContent = [METALS, STONES][k][v.pick[k]][0]; [...r.lastChild.children].forEach((b, n) => b.setAttribute('aria-pressed', n === v.pick[k])); }); paint(v); done(money(cost(v.i, v.pick))); };
  [...box.children].forEach((r, k) => [...r.lastChild.children].forEach((b, n) => b.onclick = () => { v.pick[k] = n; v.v += 2; show(); })); show();
}
const band = piece($('mk'), 2, .86); band.to = 1; options($('mkopt'), band, p => $('mkp').textContent = p);
$('mkadd').onclick = e => add(2, band.pick, '', e.target);

/* ---------- hero: an endless loop, every piece passes the arch and steps out as it gets there ---------- */
const heroes = ITEMS.map((_, i) => { const v = piece($('arch'), i, .74); v.orb = true; return v; });
let cur = 0, goal = 0, phase = 0, playing = !still, clock = 0;
const icon = () => { $('play').innerHTML = playing ? '<svg viewBox="0 0 16 16"><path d="M3 1h4v14H3zM10 1h4v14h-4z"/></svg>' : '<svg viewBox="0 0 16 16"><path d="M4 1l10 7-10 7z"/></svg>'; $('play').setAttribute('aria-label', playing ? 'Pause' : 'Play'); };
function hero(k) { goal = k; cur = ((k % N) + N) % N; clock = 0; $('hn').textContent = ITEMS[cur].name; $('hp').textContent = money(cost(cur, ITEMS[cur].pick)); $('hl').href = '#' + ITEMS[cur].slug; }
$('prev').onclick = () => hero(goal - 1); $('next').onclick = () => hero(goal + 1); $('play').onclick = () => { playing = !playing; clock = 0; icon(); };
$('hadd').onclick = e => { add(cur, ITEMS[cur].pick, '', e.target); heroes[cur].v += 3; };
$('stage').onclick = e => { const x = e.clientX - innerWidth / 2, a = $('arch').offsetWidth / 2; if (moved <= 8 && Math.abs(x) > a * .8) hero(goal + Math.sign(x)); };

/* ---------- product view, one address per piece ---------- */
let big = null, from = null, kin = [];
function route() {
  const i = ITEMS.findIndex(t => '#' + t.slug === location.hash);
  if (big) { drop(big); big = null; kin.forEach(drop); kin = []; }
  const on = i >= 0; $('view').hidden = !on; $('main').inert = on; document.body.classList.toggle('open', on);
  if (!on) { from?.focus?.({ preventScroll: true }); from = null; return; }
  const t = ITEMS[i]; from ??= document.activeElement;
  $('vn').textContent = t.name; $('vt').textContent = t.text; $('big').style.background = t.bg; $('big').innerHTML = photo(t) && photo(t) + '<div id="swap"><button aria-pressed="true">3D view</button><button aria-pressed="false">Photo</button></div>'; $('big').classList.remove('photo');
  [...$('big').querySelectorAll('#swap button')].forEach((b, n, all) => b.onclick = () => { big.to = n ? 0 : 1; $('big').classList.toggle('photo', !!n); all.forEach(x => x.setAttribute('aria-pressed', x === b)); }); $('view').scrollTop = 0;
  const sized = t.cat === 'Rings' || t.cat === 'Bangles'; $('sizerow').hidden = !sized; $('sizerow').style.display = sized ? '' : 'none';
  big = piece($('big'), i, .92); big.to = 1; big.inside = .2; if (!still) big.ry -= 3;
  options($('vopt'), big, p => { $('vp').textContent = p; $('split').innerHTML = rowsOf(split(i, big.pick).map(([a, n]) => [a, money(n)])); });
  $('eta').textContent = `Arrives by ${day(7)}. Drag the piece to turn it.`;
  $('spec').innerHTML = rowsOf([['Product code', t.sku], ['Gold weight', t.grams + ' g'], ['Purity', '18K (750)'], ['Certificate', 'Sample, with the box'], ['Stock', i % 3 ? 'Ready to ship' : 'Only 2 left']]);
  const near = [1, 4, 7, 10].map(d => (i + d) % N);
  $('rel').innerHTML = near.map(k => `<li><a href="#${ITEMS[k].slug}" draggable="false"><span class="tile" data-stage style="background:${ITEMS[k].bg}">${photo(ITEMS[k])}</span><h3>${ITEMS[k].name}</h3></a>${money(cost(k, ITEMS[k].pick))}</li>`).join('');
  kin = near.map((k, n) => { const v = piece($('rel').children[n].querySelector('.tile'), k, .85); framed(v).view = true; return v; }); $('back').focus({ preventScroll: true });
}
const shut = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch { location.hash = 'shop'; } route(); };
$('back').onclick = shut; addEventListener('hashchange', route);
addEventListener('keydown', e => { if (e.key === 'Escape' && big && !$('cart').open) shut(); });
$('vadd').onclick = e => { add(big.i, big.pick, $('sizerow').hidden ? '' : $('size').value, e.target); big.v += 3; };

/* ---------- bag: a line is "piece|metal|stone|size" ---------- */
let bag = {};
function add(i, pick, size, b) { const k = [ITEMS[i].id, ...pick, size].join('|'); bag[k] = (bag[k] || 0) + 1; drawBag(); if (b.dataset.t) return; b.dataset.t = b.textContent; b.textContent = 'Added'; setTimeout(() => { b.textContent = b.dataset.t; delete b.dataset.t; }, 1200); }
function drawBag() {
  const rows = Object.keys(bag).filter(k => bag[k] > 0).map(k => { const [id, a, b, z] = k.split('|'), i = ITEMS.findIndex(x => x.id === id); return i < 0 || !METALS[a] || !STONES[b] ? null : { k, n: bag[k], name: ITEMS[i].name, kind: METALS[a][0] + ', ' + STONES[b][0].toLowerCase() + (z ? ', ' + z.toLowerCase() : ''), each: cost(i, [+a, +b]) }; }).filter(Boolean);
  const sum = rows.reduce((t, r) => t + r.n * r.each, 0), ship = sum && sum < 50000 ? 250 : 0;
  $('bag').textContent = `Bag (${rows.reduce((t, r) => t + r.n, 0)})`;
  const sums = `<table>${rowsOf([['Pieces, GST included', money(sum)], ['Insured delivery', ship ? money(ship) : 'Free'], ['Total', money(sum + ship)]])}</table>`;
  $('ct').textContent = { bag: 'Your bag', pay: 'Checkout', done: 'Order placed' }[step];
  if (step === 'done') $('step').innerHTML = `<p style="margin:16px 0">Order <b>${order.no}</b> for ${money(order.total)} is confirmed in this demo. It would arrive by ${order.by}.</p><p>No payment was taken and nothing will be sent.</p>`;
  else if (step === 'pay') $('step').innerHTML = `<fieldset><legend>Deliver to</legend><label><input type="radio" name="to" checked><span><b>Home</b><br>Asha Sample, 4 Example Society, Ahmedabad 380000</span></label><label><input type="radio" name="to"><span><b>Collect from the store</b><br>12 Example Road, Ahmedabad</span></label></fieldset><fieldset><legend>Pay with</legend>${['UPI', 'Card', 'Cash on delivery'].map((p, n) => `<label><input type="radio" name="by" ${n ? '' : 'checked'}><span>${p}</span></label>`).join('')}</fieldset>${sums}<button class="btn" data-go="done" style="margin-top:16px">Place demo order</button><button data-go="bag">Back to bag</button>`;
  else $('step').innerHTML = `<ul>${rows.length ? rows.map(r => `<li><span><b>${r.name}</b><br>${r.kind}<br>${money(r.each)}</span><button data-k="${r.k}" data-d="-1" aria-label="Remove one ${r.name}">−</button><b>${r.n}</b><button data-k="${r.k}" data-d="1" aria-label="Add one ${r.name}">+</button></li>`).join('') : '<li>Nothing here yet. Add a piece you like.</li>'}</ul>${rows.length ? sums + '<button class="btn" data-go="pay" style="margin-top:16px">Checkout</button>' : ''}`;
  return sum + ship;
}
let step = 'bag', order = null;
$('step').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) bag[b.dataset.k] += +b.dataset.d;
  else { if (b.dataset.go === 'done') { order = { total: drawBag(), no: 'JH' + String(Date.now()).slice(-6), by: day(7) }; bag = {}; } step = b.dataset.go; }
  drawBag(); if (b.dataset.go) $('cart').scrollTop = 0;
};
$('bag').onclick = () => { step = 'bag'; drawBag(); $('cart').showModal(); }; $('close').onclick = () => $('cart').close(); $('cart').onclick = e => { if (e.target === $('cart')) $('cart').close(); };

/* ---------- drag to turn, on any stage ---------- */
let drag = null, moved = 0;
addEventListener('pointerdown', e => { moved = 0; const el = e.target.closest?.('[data-stage]'); if (!el) return; drag = { v: el.id === 'stage' ? heroes[cur] : views.find(v => v.el === el), x: e.clientX, y: e.clientY }; });
addEventListener('pointermove', e => { if (!drag?.v) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y, v = drag.v; v.ry += dx * .01; v.rx = T.MathUtils.clamp(v.rx + dy * .006, -.9, .9); v.held = 2.5; clock = 0; moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => drag = null);
addEventListener('click', e => { if (moved > 8 && e.target.closest('[data-stage]')) { e.preventDefault(); moved = 0; } }, true);

/* ---------- size and loop ---------- */
const PAD = 200; let W = 0, VH = 0; // the canvas is taller than the window, so a fast scroll never shows its edge
function size() {
  const w = document.documentElement.clientWidth, h = innerHeight; if (w === W && h <= VH && VH - h < 140) return;
  W = w; VH = h; const ch = h + PAD * 2; R.setSize(w, ch); cam.aspect = w / ch; cam.position.z = ch / 200 / Math.tan(cam.fov * Math.PI / 360); cam.updateProjectionMatrix();
  Object.assign(sun.shadow.camera, { left: -w / 200 - 2, right: w / 200 + 2, top: ch / 200 + 1, bottom: -ch / 200 - 1, near: 1, far: 50 }); sun.shadow.camera.updateProjectionMatrix();
}
addEventListener('resize', size);
let last = performance.now(), slow = 0, tick = false; // a device that cannot keep up gets fewer pixels, never fewer frames
function frame(now) {
  const dt = Math.max(0, Math.min((now - last) / 1000, .05)); last = now;
  slow = Math.max(0, slow + (dt > .022 ? 1 : -1)); if (slow > 14 && sharp > .9) { slow = 0; sharp = Math.max(.9, sharp * .78); R.setPixelRatio(sharp); }
  if (playing && !drag && !big && scrollY < innerHeight) { clock += dt; if (clock > 3) hero(goal + 1); }
  phase = still ? goal : phase + (goal - phase) * Math.min(1, dt * 3.2);
  document.body.style.setProperty('--top', $('bag').closest('header').getBoundingClientRect().bottom + 'px');
  const top = scrollY - PAD; $('c').style.transform = `translate3d(0,${top}px,0)`;
  const seen = [];
  for (const v of views) {
    const b = v.el.getBoundingClientRect(); v.b = b; v.on = b.width > 0 && b.bottom > 20 && b.top < innerHeight + PAD && (!big || v === big || v.view === true);
    if (v.on && cards.includes(v) && b.top > 40 && b.bottom < innerHeight + 60) seen.push(v);
  }
  const turn = still || !seen.length ? null : seen[Math.floor(now / 2200) % seen.length]; // cards step out by themselves, one at a time
  for (const c of kin) c.to = +(!still && c === kin[Math.floor(now / 2200) % kin.length]);
  for (const c of cards) c.to = +(hover ? c === hover : c === turn);
  for (const v of views) {
    if (v.peak) v.el.classList.toggle('out', v.to > 0 || v.o > .3);
    if (still) v.o = v.to; else { v.v += ((v.to - v.o) * 30 - v.v * 7) * dt; v.o += v.v * dt; }
    const k = Math.max(0, v.o), deep = v.inside < 1; v.g.visible = v.on && !(deep && k < .03); if (!v.g.visible) continue;
    if (v.orb) { // place on the loop: 0 is in front of the arch, the rest wait at the sides
      const b = v.b, t = ITEMS[v.i], u = ((v.i - phase) % N + N * 1.5) % N - N / 2, f = Math.exp(-u * u * 1.5); if (Math.abs(u) > 3.6) { v.g.visible = false; continue; }
      const s = Math.min(b.width, b.height) * v.fit / 240 * (.46 + .7 * f + .1 * v.o);
      v.g.position.set((b.left + b.width / 2 - W / 2 + Math.sign(u) * (Math.min(Math.abs(u), 1) * b.width * .66 + Math.max(0, Math.abs(u) - 1) * b.width * .46)) / 100, (VH / 2 - b.top - b.height * (.53 + .1 * (1 - f))) / 100 + (still ? 0 : Math.sin(now / 900 + v.i) * .05 * s), s * 1.4 * f);
      v.g.scale.setScalar(s); v.held = Math.max(0, v.held - dt); if (!still && v.held <= 0) { v.rx *= 1 - dt * 2; const to = t.turn + Math.sin(now / 1500 + v.i) * .5 - u * 1.5; v.ry += Math.atan2(Math.sin(to - v.ry), Math.cos(to - v.ry)) * Math.min(1, dt * 4); }
      v.g.rotation.set(t.tilt + .1 + v.rx, v.ry, 0); continue;
    }
    const b = v.b, t = ITEMS[v.i], s = Math.min(b.width, b.height * .92) * v.fit / 240, grow = deep ? (v.inside + (1 - v.inside) * k) * (v.peak || 1) : 1 + .38 * k;
    v.g.position.set((b.left + b.width / 2 - W / 2) / 100, (VH / 2 - b.top - b.height * (v.el.id === 'arch' ? .56 : .5)) / 100 + (still ? 0 : Math.sin(now / 900 + v.i) * .04 * s * k), k * s * 1.3);
    v.g.scale.setScalar(s * grow); v.held = Math.max(0, v.held - dt);
    if (!still && v.held <= 0) { v.rx *= 1 - dt * 2; 
      const flat = !/Rings|Bangles/.test(t.cat), rest = t.turn + Math.sin(now / 1500 + v.i) * .6; // flat pieces swing, round ones turn all the way
      v.ry += flat ? Math.atan2(Math.sin(rest - v.ry), Math.cos(rest - v.ry)) * Math.min(1, dt * 3) : deep && k < .9 ? (t.turn - v.ry) * Math.min(1, dt * 3) : dt * (.25 + .5 * k); }
    v.g.rotation.set(t.tilt + .1 + v.rx, v.ry, 0);
  }
  sun.shadow.autoUpdate = false; if ((tick = !tick)) sun.shadow.needsUpdate = true; // shadows are soft, so every second frame is enough
  R.render(scene, cam);
}
const start = d => { bag = d?.bag || {}; saved = d?.saved || []; $('q').value = d?.q || ''; filter(); size(); hero(0); icon(); drawBag(); route(); err.remove(); R.setAnimationLoop(frame); };
start({});
