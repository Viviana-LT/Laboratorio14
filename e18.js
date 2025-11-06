class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre
        this.precio = precio
    }
}

class Carrito {
    constructor() {
        this.productos = []
    }

    agregarProducto(producto) {
        this.productos.push(producto)
    }

    calcularTotal() {
        return this.productos.reduce((total, p) => total + p.precio, 0)
    }

    mostrarResumen() {
        this.productos.forEach(p => console.log(`${p.nombre}: $${p.precio}`))
        console.log(`Total: $${this.calcularTotal()}`)
    }
}

const carrito = new Carrito()
carrito.agregarProducto(new Producto("Laptop", 3500))
carrito.agregarProducto(new Producto("Mouse", 120))
carrito.agregarProducto(new Producto("Teclado", 250))
carrito.mostrarResumen()
