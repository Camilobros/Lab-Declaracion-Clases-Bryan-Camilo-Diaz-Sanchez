class Pelicula{
    constructor(titulo, duracion){
        this.titulo = titulo;
        this.duracion = duracion;
        this.precioBase = 15000;
    };


    precioBoleta(){
        return this.precioBase;
    };


    ficha(){
        return "El titulo es: " + this.titulo + " La duracion es: " + this.duracion + " Y el precio es: " + this.precioBoleta() ;
    };

};

class PeliculaVIP extends Pelicula{
    constructor(titulo,duracion, incluyeComida = true){
        super(titulo, duracion);
        this.incluyeComida = incluyeComida;
    }

    precioBoleta(){

        if(this.incluyeComida === true){
            return super.precioBoleta() + 18000;
        };
       return super.precioBoleta() + 25000;


       
    };
};

const peli1 = new Pelicula ("Titanes del pacifico", "160min");
const peli2 = new PeliculaVIP ("El planeta de los simios" , "220min")

console.log(peli1.ficha());
console.log(peli2.ficha());