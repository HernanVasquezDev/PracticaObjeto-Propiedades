class Empleado {
       constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.active = true;
    }
    presentarse() {
        return `Hola, ${this.nombre} eres ${this.cargo}`
    }

    calcularSalarioAnual(){
        return this.salario * 12;
    }

    desactivar() {
        this.active = false;
        return `${this.nombre} ha sido desactivado`
    }

    info() {
        return `Nombre: ${this.nombre} | Cargo: ${this.cargo} | salario: ${this.salario} | Activo: ${this.active}`
    }
}
let operador = new Empleado("Polanco", "Pedorro", 3000)
console.log(operador.presentarse());
console.log(operador.calcularSalarioAnual());
console.log(operador.desactivar());

console.log(operador.info());


class Lider extends Empleado {
     constructor(nombre, salario, equipo) {
        super(nombre, "Lider", salario);
        this.equipo = equipo;
     }
     presentarseEquipo() {
        return `Equipo de ${this.nombre}: ${this.equipo.join(", ")}`;
     }
     agregarMiembro(nombre) {
        this.equipo.join(nombre);
        return `${nombre} agregado al equipo`;
     }
     info() {
        return `${super.info()} | Miembros del equipo: ${this.equipo.length}`;
     }
    }

let Lider1 = new Lider("Arya", 20000, ["Polanco", "Tuti"]);
let Lider2 = new Lider("Polanco", 30000,["Pancracia", "Juancho"]);
console.log(Lider1.calcularSalarioAnual());
console.log(Lider1.desactivar());
console.log(Lider1.info());
// console.log(Lider1.presentarseEquipo());
Lider1.agregarMiembro("George");
console.log(Lider1.agregarMiembro());
console.log(Lider1.presentarseEquipo());

//completo

const empleados = [
    new Empleado("A", "DEV", 2000),
    new Empleado("B", "DEV", 2100),
    new Empleado("C", "DEV", 1900),
    new Empleado("D", "DEV", 2300),
    Lider1,
    Lider2
];

let costoMensual = 0;
for(let e of empleados) {
    costoMensual += e.salario; 
}

console.log("Total Mensual:", costoMensual);
console.log("Total anual", costoMensual * 12);

empleados[0].desactivar();
console.log(empleados[0].info());

console.log(Lider1.presentarseEquipo());
console.log(Lider1.info());

console.log(Lider2.info());
console.log(Lider2.presentarseEquipo());






