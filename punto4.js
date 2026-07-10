class Vehiculo{
    constructor(placa,pasajeros){
        this.placa = placa;
        this.pasajeros = pasajeros;
    };


    tarifa(){
        return 2950;
    };

    reporte(){
        return "la placa es: " + this.placa + " Los pasajeros son: " + this.pasajeros + "\n Y la tarifa es: " + this.tarifa();
    };
};

class Alimentador extends Vehiculo{
    tarifa(){
        return 0;
    };
};

class BusDual extends Vehiculo{
    constructor(placa,pasajeros, esElectrico = true){
        super(placa,pasajeros);
        this.esElectrico = esElectrico;
    };

    tarifa(){
        if(this.esElectrico === true){
            return 2500
        }else{
            return 3200
        };
    };
};

let flota = [
    new Vehiculo("SITP-001", 30),                  
    new Alimentador("ALIM-002", 40),               
    new BusDual("DUAL-003", 50, true)              
];


for (let bus of flota) {
    
    console.log(bus.reporte());

    console.log("\n-------------------\n"); 
}
