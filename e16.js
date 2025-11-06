class Empleado {
    constructor(nombre, sueldoBase) {
        this.nombre = nombre
        this.sueldoBase = sueldoBase
    }

    calcularSueldo() {
        return this.sueldoBase
    }
}

class Programador extends Empleado {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase)
        this.lenguaje = lenguaje
    }

    calcularSueldo() {
        return super.calcularSueldo() * 1.10
    }
}

class ProgramadorSenior extends Programador {
    calcularSueldo() {
        return super.calcularSueldo() * 1.25
    }
}

const emp = new Empleado("Juan", 2000)
const prog = new Programador("Sara", 2500, "JavaScript")
const senior = new ProgramadorSenior("Carlos", 3000, "Python")

console.log(emp.nombre, emp.calcularSueldo())
console.log(prog.nombre, prog.calcularSueldo())
console.log(senior.nombre, senior.calcularSueldo())
