const fs = require('fs');
const path = require('path');


const dirPath = process.cwd();

for (let i = 0; i < 10; i++) {
    const filePath = path.join(dirPath, `log${i}.txt`);
    fs.writeFile(filePath, `This is log file number ${i}`, (err) => {
        if (err) throw err;
        console.log(`Created file: log${i}.txt`);
    });
}
