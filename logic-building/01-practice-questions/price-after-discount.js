/* Price after discount: Given price and discountPercent (e.g., 200 and 15), return the final price after discount. */

let price = 2000;
let discountPercent = 15;
let finalPrice;
let discountedPrice;

if(price < 2000){
    discountedPrice = 0;
    console.log(`Total Price: ${price}\nDiscounted Price: ${discountedPrice}\nPrice after discount: ${price}`);
}else{
    discountedPrice = (price * discountPercent) / 100;
    finalPrice = price - discountedPrice;
    console.log(`Total Price: ${price}\nDiscounted Price: ${discountedPrice}\nPrice after discount: ${finalPrice}`);
}