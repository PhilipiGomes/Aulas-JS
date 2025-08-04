// Em Node.js, caso necessário:
// const { performance } = require('perf_hooks');

function isPrime(i) {
  if (i <= 1) return false;
  if (i <= 3) return true;
  if (i % 2 === 0) return i === 2;
  const raiz = Math.sqrt(i);
  for (let j = 3; j <= raiz; j += 2) {
    if (i % j === 0) return false;
  }
  return true;
}

function findPrimesUpTo(n, func) {
  let count = 0;
  for (let i = 2; i <= n; i++) {
    if (func(i)) count++;
  }
  return `Entre 2 e ${n}, há ${count} números primos`;
}

function formatPrettyMs(ms) {
  return `${ms.toFixed(3)} ms`;
}

/**
 * Formata milissegundos no estilo HH:MM:SS.mmm,
 * omitindo horas/minutos se zero.
 */
function formatHHMMSS(ms) {
  const total = Math.floor(ms);
  // Obtem a parte inteira de milissegundos
  const msi = total % 1000;
  const secs = Math.floor(total / 1000) % 60;
  const mins = Math.floor(total / 60000) % 60;
  const hrs  = Math.floor(total / 3600000);

  const pad = (num, len = 2) => String(num).padStart(len, '0');
  const pad3 = num => String(num).padStart(3, '0');

  let str = '';

  if (hrs > 0) {
    str += pad(hrs) + ':';
    str += pad(mins) + ':' + pad(secs) + '.' + pad3(msi);
  } else if (mins > 0) {
    str += mins + ':' + pad(secs) + '.' + pad3(msi);
  } else {
    str += secs + '.' + pad3(msi);
  }

  return str;
}

function formatElapsed(elapsed) {
  if (elapsed < 1000) {
    return formatPrettyMs(elapsed);
  }
  return formatHHMMSS(elapsed);
}

async function benchmark(n) {
  console.log('-------------------------------');
  const start = performance.now();
  const result = findPrimesUpTo(n, isPrime);
  const elapsed = performance.now() - start;

  console.log(result);
  console.log(`Tempo Decorrido: ${formatElapsed(elapsed)}`);
  console.log('-------------------------------');
}

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout,
});
readline.question('Número máximo: ', n1 => {
  benchmark(Number(n1));
  readline.close();
});
