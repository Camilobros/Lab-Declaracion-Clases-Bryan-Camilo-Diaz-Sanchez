class UsuarioNequi{
    constructor(nombre, saldo){
        this.nombre = nombre;
        this.saldo = saldo;
    };

    enviar(monto){
        if(monto > this.saldo){
            return "EStimado " + this.nombre + "  Su saldo es insuficiente";
        }else{
            this.saldo = this.saldo - monto;
            return "Estimado " + this.nombre + "   su nuevo saldo es: " + this.saldo;
        };
    };
};

class ComersioNequi extends UsuarioNequi{
    constructor(nombre,saldo,comision){
        super(nombre,saldo);

        this.comision = comision;
    };

    enviar(monto){

        let sumacomicion = monto * (this.comision / 100);

        let total = sumacomicion + monto;

        return super.enviar(total);
    
    };
};

const user1 = new UsuarioNequi ("Camilo" , 1000);

const comercio1 = new ComersioNequi("Tienda Central", 2000, 3);

const comercio2 = new ComersioNequi("Tienda Central2", 1000, 3);

console.log("Usuario normal: " , user1.enviar(1000));

console.log("Comersio: " , comercio1.enviar(1000));

console.log("Comersio: " , comercio2.enviar(1000));
