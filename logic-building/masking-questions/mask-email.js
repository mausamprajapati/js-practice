/* Mask email username: Given an email like "vikram@gmail.com", keep the first 2 characters of the username and mask the rest with * plus the domain: "vi****@gmail.com".  */


let email = "vikram@gmail.com";
let firstTwoChar = email.slice(0,2);
let domainName = email.slice(email.indexOf('@'));

function mask(){
    let stars = "";

    for(let i = 2; i < email.length-1; i++){
        if(email[i] === "@"){
            break
        }
        stars = stars + "*";
    }
    return stars;
}

let result = firstTwoChar + mask() + domainName;

console.log(result);