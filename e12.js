class Producto{
    #nombre;
    #precio;
    #stock;

    constructor(nombre,precio,stock){
        this.#nombre=nombre;
        this.setPrecio(precio);
        this.setStock(stock);
    }
    setNombre(nombre){
        this.#nombre=nombre;
    }
    getNombre(){
        return this.#nombre;
    }
    setPrecio(precio){
        let precioN=Number(precio);
        
        if(precioN>0)
            this.#precio=precioN;
    }
    getPrecio(){
        return "$"+(this.#precio).toFixed(2);;
        
    }
    setStock(stock){
        if(stock>0)
            this.stock=stock;
        else{
            console.log("No puede haber un stock negativo")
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

Helado.setPrecio("2.15"); 
console.log(Helado.getPrecio());