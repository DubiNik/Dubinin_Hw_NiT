require('dotenv').config();

const parseNameArg = (argv) => {
  const index = argv.findIndex((item) => item === '--name' || item.startsWith('--name='));
  if (index === -1) return null;

  const current = argv[index];
  if (current.includes('=')) {
    return current.split('=')[1] || null;
  }

  return argv[index + 1] && !argv[index + 1].startsWith('--') ? argv[index + 1] : null;
};

const userName = parseNameArg(process.argv.slice(2)) || process.env.NAME || 'unknown user';
console.log(`Hello ${userName}!`);
