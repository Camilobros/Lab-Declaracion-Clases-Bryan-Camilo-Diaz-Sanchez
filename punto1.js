class Restaurante{
    constructor(nombre,categoria,calificacion){
        this.nombre = nombre;
        this.categoria = categoria;
        this.calificacion = calificacion;
    };

    describir(){
        return "El nombre es: " + this.nombre + " La categoria es: " + this.categoria + " La clasificacion es: " + this.calificacion ;
    };

    estaBienCalificado(){
        return this.calificacion >= 4.5;
    };

};

const restaurante1 = new Restaurante ("cantares", "comida general", 4.9);

const restaurante2 = new Restaurante ("burgerwold" , "comidas rapidas", 3.5);


console.log(restaurante1.describir(),"\n Y esta bien clasificado?" , restaurante1.estaBienCalificado());

console.log(restaurante2.describir(),"\n Y esta bien clasificado?" , restaurante2.estaBienCalificado());