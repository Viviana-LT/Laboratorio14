const lanzamientoDado = (min,max) =>{
    let d=Math.round(Math.random()*(max-min)+min);
    console.log("Lanzamiento del dado: "+d);
    return d;
    
}
console.log("Suma: "+(lanzamientoDado(1,6)+lanzamientoDado(1,6))); 
