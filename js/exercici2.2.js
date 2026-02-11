   function Calcular() {
     // Captura el valor del camp amb id="num" i ho guarda a la variable x
     let x = document.getElementById("num").value;
     let y = document.getElementById("total").value;
     let result = y/x;
     
     
 
     document.getElementById("output").innerHTML = `Cada uno tiene que pagar ${result}€ `;
    }
