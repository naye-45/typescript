interface ITrabajador{
    trabajar():void;
}

abstract class Empleado{

    nombre:string;
    salarioBase:number;

    constructor(nombre:string,salarioBase:number){
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    mostrarInformacion():void{
        console.log("Empleado: " + this.nombre);
    }

    abstract calcularSalario():number;
}


// SUBCLASES

class Desarrollador extends Empleado implements ITrabajador{

    calcularSalario(): number {
        let bono = 500;
        return this.salarioBase + bono;
    }

    trabajar():void{
        console.log("El desarrollador programa aplicaciones");
    }
}


class Diseñador extends Empleado implements ITrabajador{

    calcularSalario(): number {
        let bono = 300;
        return this.salarioBase + bono;
    }

    trabajar():void{
        console.log("El diseñador crea interfaces visuales");
    }
}


class Gerente extends Empleado implements ITrabajador{

    calcularSalario(): number {
        let bono = 1000;
        return this.salarioBase + bono;
    }

    trabajar():void{
        console.log("El gerente coordina al equipo");
    }
}


// ARREGLO

const empleados: Empleado[] = [

    new Desarrollador("Carlos",1200),
    new Diseñador("Ana",1000),
    new Gerente("Luis",2000)

];


// POLIMORFISMO

empleados.forEach((empleado)=>{

    empleado.mostrarInformacion();

    console.log(
        "Salario total: $" +
        empleado.calcularSalario()
    );

    console.log("----------------");
});


// INTERFACES

const dev = new Desarrollador("Pedro",1500);

dev.trabajar();