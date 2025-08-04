const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

readline.question("Número 1:", (n1) => {
  readline.question("Número 2:", (n2) => {
    console.log(`Soma: ${Number(n1) + Number(n2)}`);
    readline.close();
  });
});
