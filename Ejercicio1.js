class Empleado{
    constructor(nombre, cargo, salario){
        this.nombre = nombre
        this.cargo = cargo,
        this.salario = salario
        this.activo = true
    }
    presentarse(){
        return this.nombre +" "+this.cargo
    }
    calcularSalarioAnual(){
        return this.salario * 12
    }
    desactivar(){
        this.activo = false
        return "Cambio activo a falso confirmado"
    }
    info(){
        return this.nombre+" "+this.cargo+" "+"Salario Mensual: "+this.salario+" "+"Activo: "+this.activo
    }
}

let empleado = new Empleado("Luis","suprevisor",25000);
let empleado2 = new Empleado("Brayan","Gerente",30000);
let empleado3 = new Empleado("Andres","Analista",27000);

console.log("Ejericio 1.1\n")
console.log(empleado.presentarse())
console.log("Salario Anual:",empleado.calcularSalarioAnual())
console.log(empleado.info())
console.log(empleado.desactivar()) 
console.log(empleado.info())
console.log("------------------------------------------------------")

console.log(empleado2.presentarse())
console.log("Salario Anual:",empleado2.calcularSalarioAnual())
console.log(empleado2.info())
console.log("------------------------------------------------------")

console.log(empleado3.presentarse())
console.log("Salario Anual:",empleado3.calcularSalarioAnual())
console.log(empleado3.info())

console.log("\n")
console.log("=======================================================")


class Lider extends Empleado{
    constructor(nombre, salario, equipo){
        super(nombre,"Lider de equipo", salario)
        this.cargo = "Lider de equipo"
        this.equipo = equipo
    }
    presentarEquipo(){
        return `Mi equipo está formado por: ${this.equipo.join(", ")}`;
    }
    agregarMiembro(nombre){
        this.equipo.push(nombre)
        return nombre +" Agregado(a) Correctamente"
    }
    info(){
     
        return `Nombre: ${this.nombre} Cargo: ${this.cargo} Salario Mensual: ${this.salario} Activo: ${this.activo} 
        Numero de personas en el equipo ${this.equipo.length}`
         
        
    }
}

console.log("Ejercicio 1.2\n")

let equipo1 = ["juan","pedro","maria"]
let lider1 = new Lider("Luis Eduardo", 30000,equipo1)
console.log(lider1.nombre,"Salario Anual:",lider1.calcularSalarioAnual())
console.log(lider1.desactivar())
console.log(lider1.info())
console.log(lider1.agregarMiembro("Ana"))
console.log(lider1.presentarEquipo())
console.log("----------------------------------------------------")

let equipo2 = ["david","yesica","sandra"]
let lider2 = new Lider("Pedro", 30000,equipo2)
console.log(lider2.nombre,"Salario Anual:",lider2.calcularSalarioAnual())
console.log(lider2.desactivar())
console.log(lider2.info())
console.log(lider2.agregarMiembro("Nathalia"))
console.log(lider2.presentarEquipo())

console.log("\n")
console.log("=======================================================")
console.log("Ejercicio 1.3")

let empleado4 = new Empleado("manuel","vigilante",15000)
let empleado5 = new Empleado("carolina","recepcionista",17000)
let empleado6 = new Empleado("jose","auxiliar",19000)
let empleado7 = new Empleado("daniel","operador de bodega",18000)


let equipo3 = ["antonio","juan","lucas"]
let lider3 = new Lider("eduardo", 30000,equipo3)

let equipo4 = ["marta","mateo","santiago"]
let lider4 = new Lider("Abrahan", 35000,equipo4)

let totalEmpleados = [empleado,empleado2,empleado3,empleado4,empleado5,empleado6,empleado7,lider1,lider2,lider3,lider4]
let costoTotal = 0
for (let i in totalEmpleados) {
    costoTotal += totalEmpleados[i].salario
}
console.log("costo total mensual: "+"$ "+costoTotal.toLocaleString("es-CO"))
let costoTotalAnual = costoTotal * 12
console.log("Costo total Anual: "+"$ "+costoTotalAnual.toLocaleString("es-CO"))
console.log("----------------------------------------------------")
empleado5.desactivar()
console.log(empleado5.info())
console.log("----------------------------------------------------")

for (let i in totalEmpleados) {
    if(totalEmpleados[i].cargo=="Lider de equipo"){
        console.log(totalEmpleados[i].info())
        console.log(totalEmpleados[i].presentarEquipo())
        console.log("----------------------------------------------------")
    }
}