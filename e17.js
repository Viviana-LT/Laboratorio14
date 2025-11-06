class Cuenta {
    #saldo
    constructor(saldoInicial = 0) {
        this.#saldo = saldoInicial
    }

    depositar(monto) {
        if (monto > 0) this.#saldo += monto
    }

    retirar(monto) {
        if (monto > 0 && monto <= this.#saldo) this.#saldo -= monto
    }

    obtenerSaldo() {
        return this.#saldo
    }

    transferir(monto, otraCuenta) {
        if (monto > 0 && monto <= this.#saldo) {
            this.retirar(monto)
            otraCuenta.depositar(monto)
        }
    }
}

class CuentaAhorro extends Cuenta {
    retirar(monto) {
        if (monto > 0 && monto <= this.obtenerSaldo()) super.retirar(monto)
    }
}

class CuentaCorriente extends Cuenta {
    constructor(saldoInicial = 0, limite = 500) {
        super(saldoInicial)
        this.limite = limite
    }

    retirar(monto) {
        if (monto > 0 && monto <= this.obtenerSaldo() + this.limite) super.retirar(monto)
    }
}

const ahorro = new CuentaAhorro(1000)
const corriente = new CuentaCorriente(500, 300)

ahorro.retirar(200)
corriente.retirar(700)
ahorro.transferir(100, corriente)

console.log(ahorro.obtenerSaldo())
console.log(corriente.obtenerSaldo())
