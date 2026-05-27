interface IAcceso{
    obtenerAcceso():void;
}

abstract class Curso{

    titulo:string;
    instructor:string;
    duracion:number;

    constructor(
        titulo:string,
        instructor:string,
        duracion:number
    ){
        this.titulo = titulo;
        this.instructor = instructor;
        this.duracion = duracion;
    }

    mostrarCurso(): void {

        console.log("Título: " + this.titulo);
        console.log("Instructor: " + this.instructor);
        console.log("Duración: " + this.duracion + " horas");
    }
}


// CURSO GRATIS

class CursoGratis extends Curso implements IAcceso{

    precio:number;

    constructor(
        titulo:string,
        instructor:string,
        duracion:number
    ){
        super(titulo,instructor,duracion);

        this.precio = 0;
    }

    obtenerAcceso(): void {

        console.log(
            "Acceso limitado al contenido básico"
        );

        console.log("Precio: GRATIS");
    }
}


// CURSO PAGO

class CursoPago extends Curso implements IAcceso{

    precio:number;

    constructor(
        titulo:string,
        instructor:string,
        duracion:number,
        precio:number
    ){
        super(titulo,instructor,duracion);

        this.precio = precio;
    }

    obtenerAcceso(): void {

        console.log("Acceso completo al curso");

        console.log("Precio: $" + this.precio);
    }
}


// CURSO PREMIUM

class CursoPremium extends Curso implements IAcceso{

    precio:number;

    constructor(
        titulo:string,
        instructor:string,
        duracion:number,
        precio:number
    ){
        super(titulo,instructor,duracion);

        this.precio = precio;
    }

    obtenerAcceso(): void {

        console.log(
            "Acceso VIP + certificados + mentorías"
        );

        console.log("Precio: $" + this.precio);
    }
}


// OBJETOS

const gratis = new CursoGratis(
    "HTML Básico",
    "Carlos Pérez",
    10
);

const pago = new CursoPago(
    "JavaScript Avanzado",
    "Ana López",
    25,
    50
);

const premium = new CursoPremium(
    "Full Stack Master",
    "Luis Torres",
    60,
    150
);


// USO

gratis.mostrarCurso();
gratis.obtenerAcceso();

console.log("----------------");

pago.mostrarCurso();
pago.obtenerAcceso();

console.log("----------------");

premium.mostrarCurso();
premium.obtenerAcceso();