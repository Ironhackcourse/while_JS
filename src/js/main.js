function iniciarSumaIterativa() {
  let total = parseFloat(document.getElementById("num").value);

  if (isNaN(total)) {
    alert(
      "⚠️ Por favor, introduce un número válido en el recuadro antes de empezar.",
    );
    return;
  }

  let continuar = true;

  while (continuar) {
    let siguienteNumero = parseFloat(
      prompt(`Total actual: ${total}\n¿Qué número deseas sumar?`),
    );

    if (isNaN(siguienteNumero)) {
      alert("⚠️ Por favor, introduce un número válido.");
      continue;
    }

    total += siguienteNumero;
    document.getElementById("resultado").textContent =
      `El resultado de la suma es: ${total}`;

    let respuesta = prompt("¿Quieres continuar (S/N)?").toUpperCase().trim();

    if (respuesta !== "S") {
      continuar = false;
    }
  }

  alert("¡Hasta luego! Gracias por participar. 👋");
}

function iniciarControlNumeros() {
  let numero = parseFloat(document.getElementById("num2").value);

  if (isNaN(numero)) {
    alert(
      "⚠️ Por favor, introduce un número válido en el recuadro antes de empezar.",
    );
    return;
  }

  let acumulador = 0;
  let contador = 0;
  let bucleActivo = true;

  contador++;

  if (numero < 0) {
    bucleActivo = false;
    alert(
      `🚫 Has introducido el número negativo: ${numero}. Terminando bucle...`,
    );
  } else {
    document.getElementById("resultado2").textContent =
      `Suma actual: ${acumulador} | Números introducidos: ${contador}`;
  }

  while (bucleActivo) {
    let siguienteNumero = parseFloat(
      prompt(
        `Suma actual de positivos: ${acumulador}\nIntroduce el siguiente número (negativo para salir):`,
      ),
    );
    if (isNaN(siguienteNumero)) {
      alert("⚠️ Entrada no válida. Introduce un número real.");
      continue;
    }

    contador++;

    if (siguienteNumero < 0) {
      bucleActivo = false;
      alert(
        `🚫 Has introducido el número negativo: ${siguienteNumero}. Terminando bucle...`,
      );
    } else {
      acumulador += siguienteNumero;

      document.getElementById("resultado2").textContent =
        `Suma actual: ${acumulador} | Números introducidos: ${contador}`;
    }
  }

}
