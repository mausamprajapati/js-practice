/* Full name formatter: Given firstName and lastName with extra spaces around them (e.g., "  rahul  ", "  sharma  "), return "Rahul Sharma". */


let firstName = " rahul  ";
let lastName = "  sharma ";

let cleanFirstName = firstName.trim();
let cleanLastName = lastName.trim();

let formattedFirstName = cleanFirstName[0].toUpperCase() + cleanFirstName.slice(1);
let formattedLastName = cleanLastName[0].toUpperCase() + cleanLastName.slice(1);

let result = formattedFirstName + " " + formattedLastName;

console.log(result);
