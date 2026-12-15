/* Mask secret API key: Given a key string like "sk_live_98a7b6c5d4e3", keep "sk_live_" (or the first 4 characters) and replace every remaining character with * ("sk_l************"). */

const apiKey = "sk_live_98a7b6c5d4e3";
const firstFourChar = apiKey.slice(0,4);
const remainingChar = apiKey.length - 4;


function mask(starCount){
    let stars = "";

    for(let i = 0; i < starCount; i++){
        stars = stars + "*";
    }
    return stars;
}

const result = firstFourChar + mask(remainingChar);

console.log(result);


