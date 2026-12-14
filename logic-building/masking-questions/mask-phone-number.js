/* Mask phone number: Given a 10-digit phone string like "9876543210", mask the first 6 digits with * and keep only the last 4 digits ("******3210"). */

let phoneNumber = "9876543210";
let lastFourDigits = phoneNumber.slice(-4);

function mask(){
    let stars = "";

    for(let i = 0; i < phoneNumber.length-4; i++){
        stars = stars + "*";
    }
    return stars;
}

let result = mask() + lastFourDigits;

console.log(result);

