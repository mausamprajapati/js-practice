/*  First and last character: Given a non-empty string str, return a new string made of its first character + last character (e.g., "hello" -> "ho"). */

let str = "hello";

let result = str[0] + str[str.length-1];
console.log(result);