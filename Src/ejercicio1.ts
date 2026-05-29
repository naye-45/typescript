class libro{
    id_libro:string;
    titulo:string;
    autor:string;
    categoria:string;
    subcategoria:String
    disponible:boolean;

    constructor( id_libro:string,titulo:string, autor:string,categoria:string,
    disponible:boolean,subcategoria:string){
        this.id_libro=id_libro;
        this.titulo=titulo;
        this.autor=autor;
        this.categoria=categoria;
        this.disponible=disponible;
        this.subcategoria=subcategoria
    }
}

class usuario{
    id_usuario:string;
    nombre:string;
    correo:string;
    telefono:string;

    constructor(id_usuario:string,nombre:string, correo:string,telefono:string){
        this.id_usuario=id_usuario;
        this.nombre=nombre;
        this.correo=correo;
        this.telefono=telefono
    }

}
class Prestamo {

    libro: libro;
    usuario: usuario;
    fechaPrestamo: Date;

    constructor(libro: libro, usuario: usuario) {
        this.libro = libro;
        this.usuario = usuario;
        this.fechaPrestamo = new Date();
    }
}

class biblioteca{
    private libros: libro[] = [];
    private usuarios: usuario[] = [];
    private prestamos: Prestamo[] = [];

    agregarLibro(libro: libro): void {

        this.libros.push(libro);

        console.log("Libro agregado correctamente");
    }

    eliminarLibro(id_libro: string): void {

        this.libros = this.libros.filter(
            libro => libro.id_libro !== id_libro
        );
            console.log("Libro eliminado correctamente");
    }

    buscarLibro(titulo: string): libro | undefined {

        return this.libros.find(
            libro => libro.titulo.toLowerCase() === titulo.toLowerCase()
        );
    }
    listarLibros(): void {


        console.log("LISTA DE LIBROS");

        this.libros.forEach(libro => {


        console.log(`
        Título: ${libro.titulo}
        Autor: ${libro.autor}
        ISBN: ${libro.id_libro}
        Categoría: ${libro.categoria}
        Subcategoría: ${libro.subcategoria}
        Disponible: ${libro.disponible ? "Sí" : "No"}
                   `);

        });
    }
        // 
    // GESTIÓN DE USUARIOS
    //

    registrarUsuario(usuario: usuario): void {

        this.usuarios.push(usuario);

        console.log("Usuario registrado correctamente");
    }

    buscarUsuario(id_usuario: string): usuario | undefined {

        return this.usuarios.find(
            usuario => usuario.id_usuario === id_usuario
        );
    }

    listarUsuarios(): void {

        console.log("===== LISTA DE USUARIOS =====");

        this.usuarios.forEach(usuario => {

            console.log(`
            Nombre: ${usuario.nombre}
            Cédula: ${usuario.id_usuario}

            `);

        });
    }

    // 
    // GESTIÓN DE PRÉSTAMOS
    //

    prestarLibro(id_libro: string, cedula: string): void {

        const libro = this.libros.find(
            libro => libro.id_libro === id_libro
        );

        const usuario = this.usuarios.find(
            usuario => usuario.id_usuario === cedula
        );

        if (!libro) {
            console.log("Libro no encontrado");
            return;
        }

        if (!usuario) {
            console.log("Usuario no encontrado");
            return;
        }

        if (!libro.disponible) {
            console.log("El libro no está disponible");
            return;
        }

        libro.disponible = false;

        const nuevoPrestamo = new Prestamo(libro, usuario);

        this.prestamos.push(nuevoPrestamo);

        console.log(`Libro "${libro.titulo}" prestado a ${usuario.nombre}`);
    }

    devolverLibro(id_libro: string): void {

        const prestamo = this.prestamos.find(
            prestamo => prestamo.libro.id_libro === id_libro
        );

        if (!prestamo) {
            console.log("No existe préstamo para este libro");
            return;
        }

        prestamo.libro.disponible = true;

        this.prestamos = this.prestamos.filter(
            p => p.libro.id_libro !== id_libro
        );

        console.log(`Libro "${prestamo.libro.titulo}" devuelto correctamente`);
    }

    listarPrestamos(): void {

        console.log("===== LISTA DE PRÉSTAMOS =====");

        this.prestamos.forEach(prestamo => {

            console.log(`
            Libro: ${prestamo.libro.titulo}
            Usuario: ${prestamo.usuario.nombre}
            Fecha: ${prestamo.fechaPrestamo}

            `);

        });
    }
}



