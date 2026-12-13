import {renderVertical} from './render.mjs';
const [input,output]=process.argv.slice(2);
try { await renderVertical(input,output); } catch(e) { console.error(e.message); process.exitCode=1; }
