# Resolve Holdings

Site do grupo e identidade visual da Resolve Holdings, dona da [Fiscora](https://fiscora.cloud) e da [CloudHost](https://cloudhosthere.com).

## Alterar o site

As páginas são geradas a partir de um só ficheiro, para o cabeçalho e o rodapé serem iguais em todas:

1. Edite os textos em `tools/build.js` (não edite os `.html` gerados).
2. Corra `node tools/build.js`. Não é preciso instalar nada além do Node.
3. Faça commit e push para `main`. O GitHub Pages publica sozinho.

O estilo está em `css/site.css` e o comportamento (menu, escolha de soluções, formulário) em `js/site.js`. O número de WhatsApp aparece em `tools/build.js` e em `js/site.js`.

`identidade.html` é a excepção: edita-se directamente.

As imagens 3D do símbolo (`img/3d/`) e a imagem de partilha (`img/partilha.png`) são geradas por `tools/imagens.js`. Só é preciso correr de novo se mudar o símbolo ou as cores: `npm i --no-save sharp` e depois `node tools/imagens.js`.

## Marca

- `logo/`: logótipo em SVG
- `logo/servicos/`: ícones dos serviços, com os mesmos desenhos de `tools/build.js`
- `logo/png/`: as mesmas versões em PNG
- Manual de identidade em `.pptx` e `.pdf`
