const gradosARadianes = (grados) =>{
    let rad=grados*(Math.PI/180);
    console.log(grados+"° => "+rad+"radianes");
    console.log("Seno: "+Math.sin(rad));
    console.log("Coseno: "+Math.cos(rad));
}
const radianesAGrados = (rad) =>{
    let gra=rad*(180/Math.PI);
    console.log(rad+"radianes => "+gra+"°");
}

gradosARadianes(45);
radianesAGrados(Math.PI/4);

