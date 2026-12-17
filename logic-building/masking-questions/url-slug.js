/* Convert a title into a URL Slug: Given "  Learn JavaScript Basics  ", trim spaces, lowercase everything, and loop through the characters to replace spaces with "-" ("learn-javascript-basics"). */

const sentence = " Learn JavaScript Basics ";
const cleanSectence = sentence.trim().toLowerCase();


function repleacSpace(addSlug){
    let urlSlug = "";

    for(let i = 0; i < addSlug.length; i++){
        if(addSlug[i] === " "){
            urlSlug = urlSlug + "-";
        }else{
            urlSlug = urlSlug + addSlug[i];
        }
    }
    return urlSlug;
}

console.log(repleacSpace(cleanSectence));
