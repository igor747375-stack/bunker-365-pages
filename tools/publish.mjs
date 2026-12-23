import { createGist } from './gist-api.js';

const gameJs = await (await fetch('./assets/index-Cjp1qO2q.js')).text();
const glbB64 = await (await fetch('./assets/worker.glb.b64.txt')).text();

const gist = await createGist({
  description: 'БУНКЕР: 365 — бандл',
  public: true,
  files: {
    'index.js': { content: gameJs },
    'worker.glb.b64': { content: glbB64 },
  },
});
console.log(gist.html_url);
