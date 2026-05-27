interface IVehiculo{
    marca:string;
    modelo:string;
    año:number;
    encender():void;
    mover(): void;

   
}
const vehiculo:IVehiculo={
    marca:"Toyota",
    modelo:"Carolla",
    año:2020,
    encender:function(){
        console.log("El carro esta encendido");
    },
    mover:function(){
        console.log("MI carro es de " + this.marca )


    }

}

class Coche implements IVehiculo{

    marca:string;
    modelo:string;
    año:number;

    constructor(marca:string, modelo:string, año:number){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    encender():void{
        console.log("El coche esta encendido");
    }

    mover():void{
        console.log("El auto se mueve por la carretera");
    }
}


// OBJETO

const micoche = new Coche("Toyota","Corolla",2022);

micoche.encender();
micoche.mover();
