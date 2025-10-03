const fs = require('fs');
const path = require('path');

const dirPath = process.cwd();

for (let i = 0; i < 10; i++) {
    const filePath = path.join(dirPath, `log${i}.txt`);
    fs.unlink(filePath, (err) => {
        if (err) throw err;
        console.log(`Deleted file: log${i}.txt`);
    });
}
