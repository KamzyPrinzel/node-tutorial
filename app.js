const {readFile, writeFile} = require('fs');
const utils = require('util');
const readFilePromise = utils.promisify(readFile);
const writeFilePromise = utils.promisify(writeFile);

const start = async () => {
    try {
        const first = await readFilePromise('./content/first.txt', 'utf8');
        const second = await readFilePromise('./content/second.txt', 'utf8');
        await writeFilePromise(
            './content/result-mind-grenade.txt', 
            `This is awesome: ${first}, ${second}`,
             {flag: 'a'});
        console.log(first, second);
    }   catch (error) { 
        console.log(error);
    }
};

start();

//Wrapper Function
/*const getText = (path) => {
    return new Promise((resolve, reject)=>{
        readFile(path, 'utf8', (err, data)=>{
            if(err){
                reject(err);
            } else {
                resolve(data);
            }
        });
    });
}; 

getText('./content/first.txt')
    .then(result => console.log(result))
    .catch(err => console.log(err));

*/