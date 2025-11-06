class Figura{
    area(){
        return 0;
    }

    perimetro(){
        return 0;
    }
}

class Cuadrado extends Figura{
    constructor (lado){
        super()
        this.lado=lado;
    }
    area(){
        return this.lado*this.lado;
    }
    perimetro(){
        return 4*this.lado;
    }
}

class Triangulo extends Figura{
    constructor(base, altura){
        super()
        this.base=base;
        this.altura=altura;
    }
    area(){
        return this.base*this.altura/2;
    }
    perimetro(){
        return 2 * Math.sqrt((this.base / 2)**2 + this.altura**2) + this.base;
    }
}

const cuadr = new Cuadrado(5);
console.log("Área del cuadrado:", cuadr.area()); 
console.log("Perímetro del cuadrado:", cuadr.perimetro());

const trian = new Triangulo(6,4);
console.log("Área del triángulo:", trian.area()); 
console.log("Perímetro del triángulo:", trian.perimetro());