import {readFileSync as read, writeFileSync as write} from 'node:fs';
const source=f=>read(f,'utf8');
write('lib/regras.mjs','// Gerado a partir de public/motor.js e public/relatorio.js\n'+source('public/motor.js')+'\n'+source('public/relatorio.js')+'\nexport {tasks, limits, choices, rounds, total, offer, left, assess, result, outcomes};\n');
write('lib/capa.ts','// Gerado a partir de jogo.html\nexport default '+JSON.stringify(source('jogo.html'))+';\n');
