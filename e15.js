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

const usuarios = [
    new Cliente("Ana", "ana@mail.com", 4),
    new Administrador("Luis", "luis@mail.com", ["crear", "editar", "eliminar"]),
    new Cliente("Marta", "marta@mail.com", 2)
]

usuarios.forEach(u => console.log(u.mostrarInfo()))
