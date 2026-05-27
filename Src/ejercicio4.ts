interface ITransaccion{

    depositar(monto:number):void;

    retirar(monto:number):void;
}


abstract class CuentaBancaria implements ITransaccion{

    titular:string;
    saldo:number;

    constructor(
        titular:string,
        saldo:number
    ){
        this.titular = titular;
        this.saldo = saldo;
    }


    // IMPLEMENTACION DE INTERFAZ

    depositar(monto:number):void{

        this.saldo += monto;

        console.log(
            "Depósito realizado: $" + monto
        );
    }


    retirar(monto:number):void{

        if(monto > this.saldo){

            console.log("Fondos insuficientes");

        }else{

            this.saldo -= monto;

            console.log(
                "Retiro realizado: $" + monto
            );
        }
    }


    // METODO ABSTRACTO

    abstract calcularInteres():number;


    mostrarInformacion():void{

        console.log(
            "Titular: " + this.titular
        );

        console.log(
            "Saldo actual: $" + this.saldo
        );
    }
}



// CUENTA AHORROS

class CuentaAhorros extends CuentaBancaria{

    calcularInteres():number{

        return this.saldo * 0.05;
    }
}


// CUENTA CORRIENTE

class CuentaCorriente extends CuentaBancaria{

    calcularInteres():number{

        return this.saldo * 0.02;
    }
}


// CUENTA EMPRESARIAL

class CuentaEmpresarial extends CuentaBancaria{

    calcularInteres():number{

        return this.saldo * 0.08;
    }
}



// OBJETOS

const ahorro = new CuentaAhorros(
    "Nayeli",
    1000
);

const corriente = new CuentaCorriente(
    "Carlos",
    2000
);

const empresarial = new CuentaEmpresarial(
    "Empresa XYZ",
    5000
);


// OPERACIONES

ahorro.depositar(300);

ahorro.retirar(200);

ahorro.retirar(5000);


console.log("----------------");

corriente.mostrarInformacion();

console.log(
    "Interés: $" +
    corriente.calcularInteres()
);


console.log("----------------");

empresarial.mostrarInformacion();

console.log(
    "Interés: $" +
    empresarial.calcularInteres()
);