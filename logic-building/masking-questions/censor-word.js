/* Censor a target word in a sentence: Given sentence = "This movie is terrible and boring" and badWord = "terrible", replace badWord with "*" repeated for its exact length ("This movie is ******** and boring"). */

const sentence = "This movie is terrible and boring";
const badWord = "terrible";
const lengthOfBadWord = badWord.length;
const indexOfBadWord = sentence.indexOf(badWord);

const beforeBadWord = sentence.slice(0, indexOfBadWord);
const afterBadWord = sentence.slice(indexOfBadWord + lengthOfBadWord);

function mask(starCount) {
  let stars = "";

  for (let i = 0; i < starCount; i++) {
    stars = stars + "*";
  }
  return stars;
}

const result = beforeBadWord + mask(lengthOfBadWord) + afterBadWord;

console.log(result);
