
//número aleatorio entre 1 al 10
let numeroSecreto = Math.floor(Math.random() * 10) + 1;

let inputNumero = document.getElementById("numero");
let botonVerificar = document.getElementById("verificar");
let resultado = document.getElementById("resultado");

botonVerificar.addEventListener("click",function(){

    let intento = parseInt(inputNumero.value);
    //console.log(intento + " " + typeof intento)

    if (isNaN(intento) || intento < 1 || intento > 10) {
        resultado.textContent ="Ingrese un número válido (1-10).";
        resultado.style.color = "#f1c40f";
        return;
    }
    
    if (intento == numeroSecreto) {
        resultado.textContent = "¡Correcto! Adivinaste el número.";
        resultado.style.color = "#2ecc71";
    } else if (intento < numeroSecreto){
        resultado.textContent = "Es un número más grande";
        resultado.style.color = "#3498db";        
    } else {
        resultado.textContent= "Es un número más pequeño";
        resultado.style.color = "#e74c3c";
    }

})