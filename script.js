

console.log("Hola desde JavaScript");

 //variables,(pueden cambiar)

	   	  let nombre = "Juan"; //tipo texto
	   	  var apellido = "Paz"; //tipo texto
	   	  let edad = 30; //tipo numerico

//constante,(no cambia, es permanente)
	   	  const ciudad = "San Lorenzo";

//se unen las variables con comas o +, para crear texto
	   	  console.log("Hola ", nombre , apellido , "tu edad es: " + edad + " y vives en: " + ciudad);

 //Tipos de  datos

	   	  let texto = "hola"; //tipo texto (string)
	   	  let numero = 10; //tipo numerico (number)
	   	  let activo = true; //tipo booleano (boolean)
	   	  let nada = null; //tipo nulo (null)
	   	  let indefinido; //tipo undefinido (undefined)

          // typeof indica el tipo de variable a identificar
	   	  console.log(typeof(indefinido))

//arreglos
let frutas = ["manzana", "pera", "uva"];
console.log(frutas[2]);

//objetos
   let persona = {
	nombre: "Matsuda",
	edad: 30,
	estudiante: false
}
console.log(persona.nombre);

//operadores matematicos
let a = 5, b = 3;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

//condicionales

 edad = 18;
 let cedula = true;


if (edad >= 18) {
	console.log("eres mayor de edad");
} else {
	console.log("eres menor de edad");
}

if (edad >= 18 && cedula == true) {
	console.log("bienvenido al divorcio")
} else {
	console.log("no puedes ingresar al divorcio");
}

let huevos = true
let pan = false

if (huevos == true || pan == true) {
	console.log("hay desayuno")
} else {
	console.log("no hay desayuno")
}

//bucles, repetir

for (let i = 0; i < 5; i++) {
	console.log("contador: " +i);
}

frutas = ["piña", "guayaba", "mango"]
for (let i = 0; i < frutas.length; i++ ){ //frutas.length: ayuda a iterar todas las frutas
console.log(frutas[i]);
}

for( let fruta of frutas ) { //ayuda a sacar elementos de la variable frutas, cada vuelta saca una
	console.log(fruta);
}

//funciones
function saludar( nombre ) { //argumento variable nombre
	return "hola" + nombre; // retorna texto hola + nombre
}
console.log(saludar("sebastian"));  //se pasa el argumento "nombre"

//metodo diferente para lograr lo anterior
function saludar( nombre) {
	console.log("hola" + nombre)
}
saludar("sebastian")

//manipular el DOM
let titulo = document.getElementById("titulo"); //se usan elementos html(solo imprime un element)
console.log(titulo.textContent);

let parrafos = document.getElementsByTagName("p"); //elements imprime mas de un elemento
for (let parrafo of parrafos ) {
	console.log(parrafo.textContent) //tambien sirve para imprimir: innerHTML
}

//modificar contenido
titulo.textContent = "hello world";
titulo.style.color =  "red";

//eventos
let boton = document.getElementById("miBoton")
boton.addEventListener("click", () => {   //agregue un evento de escucha
	alert("¡Boton presionado!"); // despliega alerta
});

let saludarBTN = document.getElementById("saludarBTN");
let tituloSaludo = document.getElementById("titulo-saludo");
let input = document.getElementById("nombre");

saludarBTN.addEventListener("click", () => {
       let nombre = input.value;
       tituloSaludo.textContent = "hola " + nombre;
});
