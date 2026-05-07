const { Command } = require('commander');
const fs = require('fs');

const program = new Command();

program
  .requiredOption('-i, --input <path>', 'шлях до вхідного файлу')
  .option('-o, --output <path>', 'шлях до файлу результату')
  .option('-d, --display', 'вивести результат у консоль')
  .option('-f, --furnished', 'лише будинки зі статусом "furnished"')
  .option('-p, --price <number>', 'максимальна ціна будинків');

program.parse(process.argv);
const options = program.opts();

if (!options.input) {
  console.error('Please, specify input file');
  process.exit(1);
}

if (!fs.existsSync(options.input)) {
  console.error('Cannot find input file');
  process.exit(1);
}

try {
  const rawData = fs.readFileSync(options.input, 'utf8');
  const lines = rawData.trim().split('\n').filter(Boolean);
  const data = lines.map((line) => JSON.parse(line));

  let result = data;

  if (options.furnished) {
    result = result.filter((h) => h.furnishingstatus === 'furnished');
  }

  if (options.price) {
    const maxPrice = parseFloat(options.price);
    result = result.filter((h) => parseFloat(h.price) < maxPrice);
  }

  const outputData = result.map((h) => `${h.price} ${h.area}`).join('\n');

  if (options.display) {
    console.log(outputData);
  }

  if (options.output) {
    fs.writeFileSync(options.output, outputData, 'utf8');
  }
} catch (err) {
  console.error('Помилка при обробці файлу:', err.message);
}
