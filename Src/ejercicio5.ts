interface IMovimiento{
    moverse():void;
}

abstract class Animal{

    nombre:string;
    edad:number;

    constructor(nombre:string, edad:number){

        this.nombre = nombre;
        this.edad = edad;
    }

    comer():void{

        console.log(
            "Un zoologico rescata animales"
        );
    }

    abstract hacerSonido():void;
}


// PERRO

class Perro extends Animal implements IMovimiento{

    hacerSonido(): void {

        console.log(
            "El perro dice: Guau Guau"
        );
    }

    moverse(): void {

        console.log(
            "El perro corre rapidamente"
        );
    }
}


// GATO

class Gato extends Animal implements IMovimiento{

    hacerSonido(): void {

        console.log(
            "El gato dice: Miau"
        );
    }

    moverse(): void {

        console.log(
            "El gato camina silenciosamente"
        );
    }
}


// LEON

class Leon extends Animal implements IMovimiento{

    hacerSonido(): void {

        console.log(
            "El león ruge: Roooar"
        );
    }

    moverse(): void {

        console.log(
            "El león corre en la selva"
        );
    }
}


// ELEFANTE

class Elefante extends Animal implements IMovimiento{

    hacerSonido(): void {

        console.log(
            "El elefante hace: Prrrr"
        );
    }

    moverse(): void {

        console.log(
            "El elefante camina lentamente"
        );
    }
}



// OBJETOS

const perro = new Perro("Max",3);

const gato = new Gato("Michi",2);

const leon = new Leon("Simba",5);

const elefante = new Elefante("Dumbo",10);


// USO

perro.comer();
perro.hacerSonido();
perro.moverse();

console.log("----------------");

gato.comer();
gato.hacerSonido();
gato.moverse();

console.log("----------------");

leon.comer();
leon.hacerSonido();
leon.moverse();

console.log("----------------");

elefante.comer();
elefante.hacerSonido();
elefante.moverse();