/* =====================================
   FUNCIÓN: presionar(numero)
   - Se ejecuta cuando el usuario presiona un botón numérico
   - Añade el número presionado al input con id "cuenta"
   - Valida que el input no tenga más de 7 dígitos
   - Solo permite que el primer número sea '1' o '2'
===================================== */
function presionar(numero) {
  const input = document.getElementById("cuenta");
  
  // Solo permite hasta 7 dígitos
  if (input.value.length < 7) {
    // Si el input está vacío, solo acepta '1' o '2' como primer número
    if (input.value.length === 0 && (numero === '1' || numero === '2')) {
      input.value += numero;
    } else if (input.value.length > 0) {
      // Si ya hay números, permite agregar cualquiera
      input.value += numero;
    }
  }
}

/* =====================================
   FUNCIÓN: borrar()
   - Elimina el último dígito del input "cuenta"
===================================== */
function borrar() {
  const input = document.getElementById("cuenta");
  input.value = input.value.slice(0, -1);
}

/* =====================================
   FUNCIÓN: aceptar()
   - Obtiene el valor del input
   - Si está vacío, muestra un modal pidiendo que ingrese el número
   - Si hay un número, lo muestra en consola (simula envío o validación)
===================================== */
function aceptar() {
  const valor = document.getElementById("cuenta").value;
  
  // Validación: si no hay nada escrito, muestra un mensaje
  if (valor.length === 0) {
    mostrarModal("Por favor, ingrese su número de cuenta interna.");
    return;
  }

  // Si hay número ingresado, lo muestra en la consola (puedes conectar aquí tu API en el futuro)
  console.log("Número de cuenta ingresado:", valor);
}

/* =====================================
   FUNCIÓN: cancelar()
   - Redirige al usuario de regreso al menú principal (index.html)
===================================== */
function cancelar() {
  window.location.href = "index.html";
}

/* =====================================
   FUNCIÓN: mostrarModal(mensaje)
   - Muestra el modal con el texto que recibe como parámetro
   - Cambia el display del modal a "flex" para hacerlo visible
===================================== */
function mostrarModal(mensaje) {
  document.getElementById("modal-text").innerText = mensaje;
  document.getElementById("modal").style.display = "flex";
}

/* =====================================
   FUNCIÓN: cerrarModal()
   - Oculta el modal cambiando su display a "none"
===================================== */
function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
