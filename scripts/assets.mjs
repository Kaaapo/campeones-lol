// Descarga el arte oficial de cada campeón (Data Dragon, Community Dragon,
// Universo y mapa de League of Legends) y lo optimiza para la web: AVIF + WebP
// en varios anchos, videos H.264 livianos y audio MP3.
//
//   npm run assets                 todos los campeones y lo compartido
//   npm run assets -- zoe          solo un campeón
//   npm run assets -- shared       solo lo compartido (mapa, emblemas, iconos)
//
// Los originales quedan en scripts/.cache (ignorado por git) y los archivos
// optimizados en public/, que es lo que sirve la página. Necesita ffmpeg.
import { mkdir, writeFile, access, readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, 'scripts', '.cache');
const PUBLIC = path.join(ROOT, 'public');

const PATCH = '16.24.1';
const DDRAGON = `https://ddragon.leagueoflegends.com/cdn`;
const CDRAGON = 'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global';
const ABILITY_VIDEOS = 'https://d28xe8vt774jo5.cloudfront.net';
const UNIVERSE = 'https://cmsassets.rgpub.io/sanity';
const MAP = 'https://map.leagueoflegends.com/assets/images';

const universe = (file, bucket = 'universe') => `${UNIVERSE}/images/dsfx7636/${bucket}/${file}.jpg`;
const universeVideo = (file) => `${UNIVERSE}/files/dsfx7636/universe/${file}.webm`;

/**
 * Qué se descarga para cada campeón.
 *  · skins: números de aspecto que aparecen en la galería.
 *  · animated: aspectos con splash animado oficial.
 *  · region: paisaje (imagen y video) de su región en el Universo.
 *  · places: cuatro ilustraciones de la región.
 */
const CHAMPIONS = {
  viego: {
    dd: 'Viego',
    key: 234,
    hero: universe('3766d90650c9eddd2e1405489365c1ec7ef9f2be-1900x1127'),
    skins: [0, 1, 10, 19, 21, 30, 37, 43],
    animated: [43],
    region: {
      image: universe('94e4bf2e1b30ba553b4fc0f93e94983837082210-2503x1080'),
      video: universeVideo('9648da1fe76a45096b7095940d7991269d97d351'),
    },
    places: [
      universe('5d4e7caecc32fa879ccb404b6964ef4c282fb0cc-1920x1080', 'universe_live'),
      universe('a16b2a6f1de9d71d750ed8b14ebfcc8f07c8b6a4-1920x721', 'universe_live'),
      universe('ab3c2d4effe32c931570596363361436d64a2b19-1920x726', 'universe_live'),
      universe('ac8f27055808f5c375af1312c5584cae88124db0-1920x814', 'universe_live'),
    ],
  },
  zoe: {
    dd: 'Zoe',
    key: 142,
    hero: universe('6e574007f48ff528ad0f58e0bdd7c7e465c6be2e-1920x1135'),
    skins: [0, 1, 2, 9, 18, 22, 33, 45],
    animated: [],
    region: {
      image: universe('8ad3cfba4b5d7cb812562108a6e90d07e0865b3f-1920x1041'),
      video: universeVideo('d00f9e798c7e63fed1eaa8b92770f280d0c7f241'),
    },
    places: [
      universe('f81004a39c5502d766169beb4a342c46b0030d36-1920x946'),
      universe('68cbc6b051ee43da9255b97c14ad2bb60d01fe07-1920x959', 'universe_live'),
      universe('07455820a21112e0a9f5406fbb686cb5224aa0ef-1868x948', 'universe_live'),
      universe('a031f7f74df484804016c943434afa2df8233e95-1920x935', 'universe_live'),
    ],
  },
  zeri: {
    dd: 'Zeri',
    key: 221,
    hero: universe('316a7a9cb13ca9f24238b10722bcdf0e134dabab-1920x1080'),
    skins: [0, 1, 10, 19, 28, 29, 40],
    animated: [],
    region: {
      image: universe('56d6fa8581379d60cc17951edbe3d686e52bf51b-1730x1080'),
      video: universeVideo('7feffff28f5a4df3f58438b83d4553b37ae647e0'),
    },
    places: [
      universe('3f3708fe140c004ce8b41ee1be7033e3911d5c46-1730x1080'),
      universe('3b6df4047902ac8960f128d24b9f7c62051cb77f-1920x1057'),
      universe('d7858e6a65fed5e14321604dbde4f144640bd795-1920x1067'),
      universe('54fe8ac32c74bb2ae488d24f918f83b9daaf894e-1526x1050'),
    ],
  },
  kayn: {
    dd: 'Kayn',
    key: 141,
    hero: universe('6513f8a9eb12f5a3c06601b0d75b8b05542b2296-1920x1134'),
    skins: [0, 1, 2, 8, 9, 15, 20, 26],
    animated: [],
    region: {
      image: universe('1691574092da433ea3a4c896c96f8c87d5f7e45a-1920x888'),
      video: universeVideo('a9b6b551e2589189615eb4f7d56a17862ff3a882'),
    },
    places: [
      universe('e8a24e6e60fe602dae0b9211b58465ec689a8d03-1920x737', 'universe_live'),
      universe('3345032f09b6067031320bcb39526f3912ebbeb5-1920x1080', 'universe_live'),
      universe('72ad1322d9a8b12047f23f9f7d344de6735e54fc-1920x1079', 'universe_live'),
      universe('5b2f763df14096727e8b38405392126034ab9899-1920x888', 'universe_live'),
    ],
  },
  jayce: {
    dd: 'Jayce',
    key: 126,
    hero: universe('0dc3d5cacb41b3dfb73bcc8255bb22e9984f5a68-1215x717'),
    skins: [0, 3, 5, 15, 25, 35, 36, 38],
    animated: [],
    region: {
      image: universe('6c77423961def6e3a82d9a36545782f1a06386e0-4681x2114'),
      video: universeVideo('2b8b859578a41fc8a9272dacc0bdd6405a248c10'),
    },
    places: [
      universe('424d067e9e99e079462dc8067bd6c1c8bb1097b2-1920x839'),
      universe('7a12e95392eb5446a9224e044e4c0c45b8cfb850-1920x711', 'universe_live'),
      universe('d6e1ea86cef1a4de4e10720a2d0883ae05a5d697-1920x885'),
      universe('529e35506fb3f3889bed61f30a69789c3385ec1f-1920x939', 'universe_live'),
    ],
  },
  nami: {
    dd: 'Nami',
    key: 267,
    hero: universe('e42e42fb196ed82d51fb13b9d01f985bc28bb16c-1215x717'),
    skins: [0, 7, 9, 15, 24, 42, 51, 68],
    animated: [],
    // Nami no pertenece a ninguna región: su territorio es el mar de los marai
    // (portada del cómic «Hacia el abismo») y no tiene video de paisaje.
    region: { image: universe('a880c50cabe9fc3d20a98a3bf17b365c5039abef-1920x1251') },
    places: [
      universe('8f8cc99d35c30255602c13f6fa932cfae2ed7d22-1920x986', 'universe_live'),
      universe('f8b550becb50f7ee601718f9bc2a4462cb71e837-1920x1112', 'universe_live'),
      universe('8d1e6c6954be9d1caec2c913ea8e554a3532dadb-1893x955'),
      universe('f8e81eab28158e1df0460581aeaccf7de355a765-753x541', 'universe_live'),
    ],
  },
};

/** Rangos de las clasificatorias, de menor a mayor (nombre de archivo en Community Dragon). */
const TIERS = ['iron', 'bronze', 'silver', 'gold', 'platinum', 'emerald', 'diamond', 'master', 'grandmaster', 'challenger'];
/** Posiciones de la Grieta del Invocador. */
const LANES = ['top', 'jungle', 'middle', 'bottom', 'utility'];
const CLIENT = 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default';
/**
 * Sonidos de interfaz del propio juego: los del cliente (Community Dragon) y
 * los del mapa interactivo de Runaterra. Nombre con el que se guardan → origen.
 */
const CLIENT_SOUNDS = `${CLIENT}/sounds`;
const SELECT_SOUNDS = 'https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-champ-select/global/default/sounds';
const MAP_SOUNDS = 'https://map.leagueoflegends.com/assets/audio';
const SOUNDS = {
  hover: `${CLIENT_SOUNDS}/sfx-uikit-grid-hover.ogg`,
  click: `${CLIENT_SOUNDS}/sfx-uikit-button-generic-click.ogg`,
  tab: `${CLIENT_SOUNDS}/sfx-uikit-grid-click.ogg`,
  confirm: `${CLIENT_SOUNDS}/sfx-uikit-button-gold-click.ogg`,
  next: `${CLIENT_SOUNDS}/sfx-collection-browse-right-click.ogg`,
  prev: `${CLIENT_SOUNDS}/sfx-collection-browse-left-click.ogg`,
  open: `${SELECT_SOUNDS}/sfx-cs-champgrid-button-open.ogg`,
  close: `${SELECT_SOUNDS}/sfx-cs-champgrid-button-close.ogg`,
  lock: `${SELECT_SOUNDS}/sfx-cs-lockin-button-click.ogg`,
  pin: `${MAP_SOUNDS}/sfx-ui-hover-regions-01.mp3`,
  region: `${MAP_SOUNDS}/sfx-ui-click-region-01.mp3`,
  zoom: `${MAP_SOUNDS}/sfx-trans-zoom-toplevel-01.mp3`,
};
/** Video de portada del sitio oficial de League of Legends: el tráiler de la entrada. */
const TRAILER = `${UNIVERSE}/files/dsfx7636/news/8ab3e227121c53aacab0c9b9f7a48adbc65db520.webm`;

/** Recorte cuadrado de los emblemas y de sus videos de ascenso (lienzo de 1280 × 720). */
const CREST = { left: 400, top: 101, size: 480 };

/** Emblemas de región que se muestran sobre el mapa. */
const REGIONS = ['bilgewater', 'demacia', 'freljord', 'ionia', 'ixtal', 'noxus', 'piltover-zaun', 'shadow-isles', 'shurima', 'targon'];

/** Campeones que aparecen como habitantes de alguna de las regiones (id de Data Dragon). */
const DWELLERS = [
  'Viego', 'Thresh', 'Hecarim', 'Kalista', 'Karthus', 'Yorick', 'Gwen', 'Elise', 'Maokai', 'Vex',
  'Zoe', 'AurelionSol', 'Aphelios', 'Diana', 'Leona', 'Pantheon', 'Soraka', 'Taric',
  'Zeri', 'Ekko', 'Jinx', 'Viktor', 'Warwick', 'Janna', 'Blitzcrank', 'DrMundo', 'Singed', 'Twitch', 'Urgot', 'Zac', 'Ziggs', 'Renata',
  'Kayn', 'Zed', 'Ahri', 'Akali', 'Hwei', 'Irelia', 'Ivern', 'Jhin', 'Karma', 'Kennen', 'LeeSin', 'Lillia', 'MasterYi', 'Rakan',
  'Sett', 'Shen', 'Syndra', 'Varus', 'MonkeyKing', 'Xayah', 'Yasuo', 'Yone', 'Yunara',
  'Jayce', 'Caitlyn', 'Camille', 'Ezreal', 'Heimerdinger', 'Orianna', 'Seraphine', 'Vi',
  'Nami',
];

const exists = (file) => access(file).then(() => true, () => false);

async function download(url, name, attempts = 6) {
  const file = path.join(CACHE, name);
  if (await exists(file)) return file;
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} al descargar ${url}`);
      await writeFile(file, Buffer.from(await res.arrayBuffer()));
      console.log('  descargado', name);
      return file;
    } catch (error) {
      if (attempt === attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
}

const json = async (url, name) => JSON.parse(await readFile(await download(url, name), 'utf8'));

/** Genera AVIF y WebP de una imagen en cada ancho pedido. */
async function variants(source, target, widths) {
  for (const width of widths) {
    const base = sharp(source).resize({ width, withoutEnlargement: true });
    await base.clone().avif({ quality: 52, effort: 6 }).toFile(`${target}-${width}.avif`);
    await base.clone().webp({ quality: 74, effort: 6 }).toFile(`${target}-${width}.webp`);
  }
}

function ffmpeg(args) {
  const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
  if (run.status !== 0) throw new Error('ffmpeg falló: ' + args.join(' '));
}

const h264 = (source, target, crf = 27) =>
  ffmpeg([
    '-i', source, '-an',
    '-vf', 'scale=1280:-2:force_original_aspect_ratio=decrease:force_divisible_by=2',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf),
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    target,
  ]);

async function champion(id) {
  const c = CHAMPIONS[id];
  const img = path.join(PUBLIC, 'img', id);
  const video = path.join(PUBLIC, 'video', id);
  const audio = path.join(PUBLIC, 'audio', id);
  await Promise.all([img, video, audio].map((dir) => mkdir(dir, { recursive: true })));
  console.log(`\n== ${c.dd} ==`);

  console.log('Portada');
  await variants(await download(c.hero, `${id}-hero.jpg`), path.join(img, 'hero'), [960, 1440, 1900]);

  console.log('Aspectos');
  const game = await json(`${CDRAGON}/default/v1/champions/${c.key}.json`, `${id}-game.json`);
  const gamePath = (p) => `${CDRAGON}/default/${p.toLowerCase().replace('/lol-game-data/assets/', '')}`;
  for (const num of c.skins) {
    const skin = game.skins.find((s) => s.id === c.key * 1000 + num);
    const splash = await download(gamePath(skin.uncenteredSplashPath), `${id}-splash-${num}.jpg`);
    await variants(splash, path.join(img, `splash-${num}`), [640, 1215]);
    const card = await download(`${DDRAGON}/img/champion/loading/${c.dd}_${num}.jpg`, `${id}-card-${num}.jpg`);
    await variants(card, path.join(img, `card-${num}`), [154, 308]);
    if (c.animated.includes(num)) {
      h264(await download(gamePath(skin.collectionSplashVideoPath), `${id}-skin-${num}.webm`), path.join(video, `skin-${num}.mp4`));
    }
  }

  console.log('Habilidades');
  const data = (await json(`${DDRAGON}/${PATCH}/data/es_MX/champion/${c.dd}.json`, `${id}-data.json`)).data[c.dd];
  const icons = [
    ['p', `${DDRAGON}/${PATCH}/img/passive/${data.passive.image.full}`],
    ...data.spells.map((spell, i) => ['qwer'[i], `${DDRAGON}/${PATCH}/img/spell/${spell.image.full}`]),
  ];
  const folder = String(c.key).padStart(4, '0');
  for (const [key, url] of icons) {
    await sharp(await download(url, `${id}-icon-${key}.png`)).webp({ quality: 90 }).toFile(path.join(img, `icon-${key}.webp`));
    const clip = await download(
      `${ABILITY_VIDEOS}/champion-abilities/${folder}/ability_${folder}_${key.toUpperCase()}1.webm`,
      `${id}-ability-${key}.webm`,
    );
    ffmpeg([
      '-i', clip, '-an', '-vf', 'scale=960:-2',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '27',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      path.join(video, `ability-${key}.mp4`),
    ]);
    const poster = path.join(CACHE, `${id}-poster-${key}.png`);
    ffmpeg(['-ss', '1.5', '-i', clip, '-frames:v', '1', '-vf', 'scale=960:-2', poster]);
    await sharp(poster).webp({ quality: 70 }).toFile(path.join(img, `poster-${key}.webp`));
  }

  console.log('Región');
  await variants(await download(c.region.image, `${id}-region.jpg`), path.join(img, 'region'), [1280, 1920]);
  if (c.region.video) h264(await download(c.region.video, `${id}-region.webm`), path.join(video, 'region.mp4'), 28);
  for (const [i, url] of c.places.entries()) {
    await variants(await download(url, `${id}-lugar-${i}.jpg`), path.join(img, `lugar-${i}`), [640, 1280]);
  }

  console.log('Voz'); // sello de la selección de campeón y sus dos frases en español latino
  const sounds = [
    ['sello', `default/v1/champion-sfx-audios/${c.key}.ogg`],
    ['seleccion', `es_mx/v1/champion-choose-vo/${c.key}.ogg`],
    ['bloqueo', `es_mx/v1/champion-ban-vo/${c.key}.ogg`],
  ];
  for (const [name, route] of sounds) {
    const source = await download(`${CDRAGON}/${route}`, `${id}-${name}.ogg`);
    ffmpeg(['-i', source, '-c:a', 'libmp3lame', '-q:a', '5', path.join(audio, `${name}.mp3`)]);
  }
}

async function shared() {
  const img = path.join(PUBLIC, 'img', 'shared');
  await mkdir(img, { recursive: true });
  console.log('\n== Compartido ==');

  // Mapa oficial de Runaterra, sin la franja de hielo del norte ni el borde sur.
  const world = sharp(await download(`${MAP}/tiles/terrain_z1.jpg`, 'shared-mapa.jpg')).extract({
    left: 0,
    top: 450,
    width: 2048,
    height: 1392,
  });
  for (const width of [1024, 2048]) {
    const base = world.clone().resize({ width });
    await base.clone().avif({ quality: 52, effort: 6 }).toFile(path.join(img, `mapa-${width}.avif`));
    await base.clone().webp({ quality: 74, effort: 6 }).toFile(path.join(img, `mapa-${width}.webp`));
  }
  for (const region of REGIONS) {
    const crest = await download(`${MAP}/regions/${region}.png`, `shared-emblema-${region}.png`);
    await sharp(crest).webp({ quality: 90 }).toFile(path.join(img, `emblema-${region}.webp`));
  }
  for (const name of DWELLERS) {
    const icon = await download(`${DDRAGON}/${PATCH}/img/champion/${name}.png`, `shared-campeon-${name}.png`);
    await sharp(icon).resize(96).webp({ quality: 82 }).toFile(path.join(img, `campeon-${name.toLowerCase()}.webp`));
  }

  console.log('Rangos');
  const video = path.join(PUBLIC, 'video', 'shared');
  await mkdir(video, { recursive: true });
  const { left, top, size } = CREST;
  for (const tier of TIERS) {
    // El emblema y su video de ascenso comparten lienzo: con el mismo recorte
    // quedan alineados y la imagen puede relevar al video cuando termina.
    const emblem = await download(`${CLIENT}/images/ranked-emblem/emblem-${tier}.png`, `shared-rango-${tier}.png`);
    const crop = await sharp(await sharp(emblem).resize(1280, 720).png().toBuffer())
      .extract({ left, top, width: size, height: size })
      .png()
      .toBuffer();
    await sharp(crop).webp({ quality: 86, alphaQuality: 90 }).toFile(path.join(img, `rango-${tier}-${size}.webp`));
    // Miniatura para la escalera: el emblema solo, sin el aire del lienzo.
    await sharp(await sharp(crop).trim({ threshold: 8 }).png().toBuffer())
      .resize(120, 120, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 84, alphaQuality: 90 })
      .toFile(path.join(img, `rango-${tier}-mini.webp`));
    // El video trae transparencia (VP9): se compone sobre negro y se recorta.
    const clip = await download(`${CLIENT}/videos/ranked/tier-promotion-to-${tier}.webm`, `shared-rango-${tier}.webm`);
    ffmpeg([
      '-c:v', 'libvpx-vp9', '-i', clip, '-an',
      '-filter_complex',
      `color=black:s=1280x720:r=30[bg];[bg][0:v]overlay=shortest=1,crop=${size}:${size}:${left}:${top},format=yuv420p`,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-movflags', '+faststart',
      path.join(video, `rango-${tier}.mp4`),
    ]);
  }

  console.log('Sonidos del juego');
  const audio = path.join(PUBLIC, 'audio', 'shared');
  await mkdir(audio, { recursive: true });
  const mp3 = (source, name) => ffmpeg(['-i', source, '-c:a', 'libmp3lame', '-q:a', '5', path.join(audio, `${name}.mp3`)]);
  for (const [name, url] of Object.entries(SOUNDS)) {
    mp3(await download(url, `shared-sonido-${name}${path.extname(url)}`), name);
  }
  for (const tier of TIERS) {
    // El sonido que acompaña a la animación de ascenso de cada rango.
    mp3(await download(`${CLIENT_SOUNDS}/ranked/sfx-tier-wings-promotion-to-${tier}.ogg`, `shared-sonido-rango-${tier}.ogg`), `rango-${tier}`);
  }

  console.log('Tráiler');
  const trailer = await download(TRAILER, 'shared-trailer.webm');
  ffmpeg([
    '-i', trailer, '-an',
    '-vf', 'scale=1280:-2',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(video, 'trailer.mp4'),
  ]);
  const still = path.join(CACHE, 'shared-trailer.png');
  ffmpeg(['-ss', '0.3', '-i', trailer, '-frames:v', '1', still]);
  await variants(still, path.join(img, 'trailer'), [640, 1280]);

  console.log('Posiciones y minimapa');
  for (const lane of LANES) {
    const icon = await readFile(await download(`${CLIENT}/svg/position-${lane}.svg`, `shared-posicion-${lane}.svg`), 'utf8');
    // Se quita la hoja de estilos del cliente y los colores fijos: el icono toma el color del texto.
    const clean = icon
      .replace(/<\?xml[^>]*\?>\s*/g, '')
      .replace(/ class="[^"]*"/g, '')
      .replace(/fill="#785a28"/g, 'fill="currentColor"')
      .replace(/fill="#c8aa6e"/g, 'fill="currentColor"');
    await writeFile(path.join(img, `posicion-${lane}.svg`), clean);
  }
  const rift = await download(`${DDRAGON}/${PATCH}/img/map/map11.png`, 'shared-grieta.png');
  await sharp(rift).webp({ quality: 88 }).toFile(path.join(img, 'grieta.webp'));
}

await mkdir(CACHE, { recursive: true });
const targets = process.argv.slice(2);
const wanted = targets.length ? targets : [...Object.keys(CHAMPIONS), 'shared'];
for (const target of wanted) {
  if (target === 'shared') await shared();
  else if (CHAMPIONS[target]) await champion(target);
  else throw new Error(`No conozco "${target}". Opciones: ${Object.keys(CHAMPIONS).join(', ')}, shared`);
}
console.log('\nListo.');
