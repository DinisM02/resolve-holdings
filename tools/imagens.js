// Gera as imagens 3D do símbolo (as três peças do R em relevo) e a imagem de partilha.
// Uso: npm i --no-save sharp && node tools/imagens.js
const fs = require("fs"), path = require("path"), sharp = require("sharp");
const OUT = path.join(__dirname, "..", "img");
const P = {
  base: '<rect x="10" y="10" width="24" height="80" rx="3"/>',
  arco: '<path d="M40 10H58A22 22 0 0 1 58 54H40Z"/>',
  avanco: '<path d="M40 60H63L90 90H67Z"/>',
};
// Paletas: frente (degradê), lados (do mais claro ao mais escuro)
const COR = {
  claro: { front: ["#ffffff", "#dfe6ff"], side: ["#b7c5ff", "#3f58c9"], rim: "#ffffff" },
  cobalto: { front: ["#3d6bff", "#1240e0"], side: ["#1035b8", "#06165c"], rim: "#8fa8ff" },
  laranja: { front: ["#ff8a57", "#ff5a1f"], side: ["#e2480f", "#7a2104"], rim: "#ffc2a6" },
};
const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, "0")).join("");

// Uma peça extrudida. dir = direcção da profundidade, n = camadas.
function peca(shape, c, id, dir = [0.42, 0.62], n = 34) {
  let s = "";
  for (let k = n; k >= 1; k--) s += `<g transform="translate(${(dir[0] * k / 4).toFixed(2)} ${(dir[1] * k / 4).toFixed(2)})" fill="${mix(c.side[0], c.side[1], k / n)}">${shape}</g>`;
  s += `<defs><linearGradient id="g${id}" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${c.front[0]}"/><stop offset="1" stop-color="${c.front[1]}"/></linearGradient></defs>`;
  s += `<g fill="url(#g${id})" stroke="${c.rim}" stroke-opacity=".55" stroke-width=".5">${shape}</g>`;
  return s;
}
// Inclinação que dá a sensação de perspectiva
const TILT = "matrix(0.94 -0.16 0.12 0.97 0 0)";
const doc = (w, h, body, defs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 10}" height="${h * 10}"><defs><filter id="sh" x="-60%" y="-400%" width="220%" height="900%"><feGaussianBlur stdDeviation="5"/></filter>${defs}</defs>${body}</svg>`;
const sombra = (cx, cy, rx, ry, op = .35) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#sh)"/>`;

async function save(name, svg, w) {
  const f = path.join(OUT, name);
  await sharp(Buffer.from(svg), { density: 96 }).resize({ width: w }).webp({ quality: 88, alphaQuality: 90 }).toFile(f);
  console.log(name, fs.statSync(f).size);
}

(async () => {
  fs.mkdirSync(path.join(OUT, "3d"), { recursive: true });
  // Símbolo completo, em camadas separadas com o mesmo enquadramento,
  // para o site as poder afastar e juntar com o scroll.
  const frame = b => doc(140, 140, `<g transform="translate(26 22) ${TILT}">${b}</g>`);
  for (const [nome, cor] of [["claro", { base: "claro", arco: "claro" }], ["cobalto", { base: "cobalto", arco: "cobalto" }]]) {
    await save(`3d/r-${nome}-base.webp`, frame(peca(P.base, COR[cor.base], "b")), 1200);
    await save(`3d/r-${nome}-arco.webp`, frame(peca(P.arco, COR[cor.arco], "a")), 1200);
  }
  await save("3d/r-avanco.webp", frame(peca(P.avanco, COR.laranja, "v")), 1200);
  await save("3d/r-sombra.webp", doc(140, 140, sombra(82, 124, 46, 6, .45)), 1200);
  // Peças isoladas, para os painéis
  const solo = (shape, c, id, box, rot) => doc(120, 120, sombra(60, 104, 34, 5, .4) + `<g transform="translate(60 56) rotate(${rot}) ${TILT} translate(${-box[0]} ${-box[1]})">${peca(shape, c, id)}</g>`);
  await save("3d/peca-base.webp", solo(P.base, COR.claro, "pb", [22, 50], -14), 900);
  await save("3d/peca-arco.webp", solo(P.arco, COR.claro, "pa", [55, 32], 10), 900);
  await save("3d/peca-avanco.webp", solo(P.avanco, COR.laranja, "pv", [65, 75], -6), 900);
  await save("3d/peca-base-cobalto.webp", solo(P.base, COR.cobalto, "pbc", [22, 50], 12), 900);
  // Imagem de partilha nas redes (1200x630)
  const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<defs><radialGradient id="a" cx=".2" cy="1" r=".9"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".75"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx=".85" cy=".1" r=".8"><stop offset="0" stop-color="#3d6bff"/><stop offset="1" stop-color="#3d6bff" stop-opacity="0"/></radialGradient>
<filter id="sh" x="-60%" y="-400%" width="220%" height="900%"><feGaussianBlur stdDeviation="5"/></filter></defs>
<rect width="1200" height="630" fill="#0a1446"/><rect width="1200" height="630" fill="url(#b)"/><rect width="1200" height="630" fill="url(#a)"/>
<g transform="translate(640 34) scale(4.1)"><g transform="translate(26 22) ${TILT}">${peca(P.base, COR.claro, "ob")}${peca(P.arco, COR.claro, "oa")}${peca(P.avanco, COR.laranja, "ov")}</g></g></svg>`;
  const logo = await sharp(path.join(__dirname, "..", "logo", "png", "resolve-logo-branco-transparente-1000px.png")).resize({ width: 520 }).toBuffer();
  await sharp(Buffer.from(og)).composite([{ input: logo, left: 70, top: 236 }]).png().toFile(path.join(OUT, "partilha.png"));
  console.log("partilha.png");
})();
