/* / Truthy/falsy guard: Write getDisplayName(name) that returns name.trim() if name is a non-empty string, or "Guest" if name is empty, whitespace-only, null, or undefined. */


function getDisplayName(name){
    if(!name){
        return "Guest";
    }else if(name.trim() === ""){
        return "Guest";
    }else{
        return name.trim();
    }
}

console.log(getDisplayName(" sam"));
