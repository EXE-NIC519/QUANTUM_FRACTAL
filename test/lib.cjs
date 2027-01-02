const { chromium } = require('playwright'), path = require('path');
module.exports = async (viewport, calidad, f) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport });
  let listo = false; p.setDefaultTimeout(20000); p.on('pageerror', e => { console.log('ERR', e.stack); process.exitCode = 1; if (!listo) process.exit(1); });
  await p.goto('file://' + path.resolve(__dirname, 'juego.html') + '#dev'); await p.waitForFunction(() => self.__cc); listo = true;
  // Opciones una sola vez y no con addInitScript: escribir al inicio de cada recarga pisa la partida guardada.
  await p.evaluate(q => localStorage.setItem('ciudad-cubo-2003-op', JSON.stringify({ snd: false, mus: false, calidad: q })), calidad);
  await p.reload(); await p.waitForFunction(() => self.__cc); await p.click('#jugar'); await p.waitForTimeout(300); await p.click('text=¡Listo!'); await p.waitForTimeout(300);
  // Las pruebas de siempre corren como una partida de antes, con todo abierto. Los cierres se prueban en progreso.cjs
  await p.evaluate(() => self.ev('pro.libre=1;avisoD=1;0'));
  await f(p, n => p.screenshot({ path: n })); await b.close();
};
