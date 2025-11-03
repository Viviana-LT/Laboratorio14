const generarContraseña=()=>{
    let contra="";
    for(let i=0;i<6;i++){
        contra+=Math.ceil(Math.random()*9);
    }
    return contra;
}
console.log("Tu contraseña es: ",generarContraseña());