/*  String length check: Given a username string, return "Valid" if its trimmed length is at least 4, else "Too short". */


let userName = " sam  ";
let trimmedName = userName.trim();

if(trimmedName.length >= 4){
    console.log("Valid");
}else{
    console.log("Too short");
}