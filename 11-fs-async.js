const {readFile, writeFile} = require('fs');

console.log("First Task");
readFile('./content/first.txt', 'utf8', (err, result)=>{
    if(err){
        console.log(err);
        return;
    }
    const firstText = result;
    readFile('./content/second.txt', 'utf8', (err, result)=>{
        if (err){
            console.log(err);
            return;
        }
        const secondText = result;
        writeFile('./content/result-async.txt', 
            `Here are the results: ${firstText} ${secondText}`,
            (err, result) =>{
                if (err) {
                    console.log(err);
                    return;
                }
                console.log(result);
                console.log("First Task Completed");
            }
        );
    });
});
console.log ("Starting Next Task");