const lowerCaseWords = (mixedArray) => {
    return new Promise((resolve, reject) =>{
        if (!Array.isArray(mixedArray)){
            reject("its not an array")
        } else {
            const filtered = mixedArray
                .filter(item => typeof item === "string")
                .map (word => word.toLowerCase());

            resolve(filtered)
        }
    });
};

const mixedArray = ['PIZZA', 10, true, 25, false, 'wing']

lowerCaseWords(mixedArray)
    .then(result => console.log(result))
    .catch(error => console.error(error));