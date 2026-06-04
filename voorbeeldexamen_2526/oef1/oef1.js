function filterLetters(name,array){
    const returnarray = [];
    for (let index = 0; index < name.length; index++) {
        const element = name.charAt(index).toLowerCase();
        if(!array.find(l => l===element)){
            returnarray.push(element)
        }
    }
    const str = returnarray.join('')
    return str
}

console.log(filterLetters('Wietse',['w','e']))