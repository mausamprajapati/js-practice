/* Mask credit/debit card: Given a 16-digit card string like "4532123456789012", keep the first 4 and last 4 digits visible, and replace the middle 8 digits with * ("4532********9012"). */

const cardNumber = "4562859213478125";
const firstFourDigits = cardNumber.slice(0,4);
const lastFourDigits = cardNumber.slice(-4);
const middleStars = cardNumber.length - 8;

function mask(starCount){
    let stars = "";

    for(let i = 0; i < starCount; i++){
        stars = stars + "*";
    }
    return stars;
}

const result = firstFourDigits + mask(middleStars) + lastFourDigits;

console.log(result);

