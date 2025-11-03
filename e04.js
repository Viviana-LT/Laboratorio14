const numeroAleatorio = (min,max) =>{
    return Math.round(Math.random()*(max-min)+min);
}
console.log(numeroAleatorio(2,4));
