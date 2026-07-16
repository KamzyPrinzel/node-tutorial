const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/first.txt', 'utf-8');
const second = readFileSync('./content/second.txt', 'utf-8');

console.log(first, second);

const createfile = writeFileSync('./content/result.txt',
     `Here are the results: ${first}, and ${second}`);
