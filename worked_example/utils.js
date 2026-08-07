export function getInitials(fullName){
    return fullName.split(" ").map(n=>n[0]).join("").toUpperCase()
}

console.log(getInitials("saqib akbar"))

export function captilize(name){
    if (name.includes(" ")){
       return name.split(" ").map(n=>n[0].toUpperCase()+n.slice(1)).join(" ")
    }
    return name[0].toUpperCase()+name.slice(1)
}

console.log(captilize("saqib akbar ali"))