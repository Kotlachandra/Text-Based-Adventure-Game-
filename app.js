const readline = require('readline');

const story = [
  'You wake up in a silent forest.',
  'A wooden sign points LEFT and RIGHT.',
  'LEFT: You reach a river with a small boat.',
  'RIGHT: You find a cave with glowing stones.',
  'Inside the cave, you discover an old key.',
  'You unlock a chest and find the hidden treasure. You win!'
];

function showLine(index) {
  if (!Number.isInteger(index) || index < 0 || index >= story.length) {
    console.log('Invalid index. Use 0 to ' + (story.length - 1));
    return;
  }
  console.log(`\n[${index}] ${story[index]}\n`);
}

console.log('Text Adventure (Index Based)');
console.log('Type an index number to read that line.');
console.log("Type 'list' to show all indexes, 'exit' to quit.\n");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask() {
  rl.question('Enter index/list/exit: ', (input) => {
    const v = input.trim().toLowerCase();

    if (v === 'exit') {
      rl.close();
      return;
    }

    if (v === 'list') {
      console.log('\nStory indexes:');
      story.forEach((line, i) => console.log(`${i}: ${line}`));
      console.log();
      return ask();
    }

    showLine(Number(v));
    ask();
  });
}

ask();
