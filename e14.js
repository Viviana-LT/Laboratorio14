class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre
        this.email = email
    }

    mostrarInfo() {
        return `Nombre: ${this.nombre}, Email: ${this.email}`
    }
}

class Cliente extends Usuario {
    constructor(nombre, email, fidelidad) {
        super(nombre, email)
        this.fidelidad = fidelidad
    }

    mostrarInfo() {
        return `${super.mostrarInfo()}, Nivel de fidelidad: ${this.fidelidad}`
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
        super(nombre, email)
        this.permisos = permisos
    }

    mostrarInfo() {
        return `${super.mostrarInfo()}, Permisos: ${this.permisos.join(", ")}`
    }
}

const cliente = new Cliente("Ana", "ana@mail.com", 4)
const admin = new Administrador("Luis", "luis@mail.com", ["crear", "editar", "eliminar"])

console.log(cliente.mostrarInfo())
console.log(admin.mostrarInfo())