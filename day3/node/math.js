import fs from 'fs';

fs.writeFile('amrit.txt', 'My name is Amrit', (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('File created successfully!');
});