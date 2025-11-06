class Producto{
    #nombre;
    #precio;
    #stock;

    constructor(nombre,precio,stock){
        this.#nombre=nombre;
        this.#precio=precio;
        this.#stock=stock;
    }
    setNombre(nombre){
        this.#nombre=nombre;
    }
    getNombre(){
        return this.#nombre;
    }
    setPrecio(precio){
        if(precio>0)
            this.precio=precio;
    }
    getPrecio(){
        return this.#precio;
        
    }
    setStock(){
        if(precio>0)
            this.precio=precio;
        else{
            console.log("No haber un stock negativo")
        }
    }
    getStock(){
        return this.#stock;
    }
    vender(cantidad){
        if(this.#stock>=cantidad){
            this.#stock-=cantidad;
            console.log("Vendiste "+cantidad+" helados");
        } else{
            console.log("No puedes comprar "+cantidad+" helados");
        }
    }
}

let Helado = new Producto ("Helado", 3, 5);
console.log("Tienes "+Helado.getStock()+" helados");  
Helado.vender(7);
console.log("Tienes "+Helado.getStock()+" helados");    
Helado.vender(2);