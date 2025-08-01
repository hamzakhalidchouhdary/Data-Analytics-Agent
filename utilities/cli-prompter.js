import readline from 'readline';

const readUserQuery = async () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question('>> ', (query) => {
      rl.close();
      resolve(query);
    });
  });
};

export default readUserQuery;