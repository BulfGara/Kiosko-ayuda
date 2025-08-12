/* =====================================
   FUNCIÓN: presionar(numero)
   - Recibe un número como parámetro
   - Lo agrega al campo de texto “cuenta” 
   - Limita la cantidad máxima de caracteres a 14
===================================== */
function presionar(numero) {
  const input = document.getElementById("cuenta");  // Obtiene el input por su ID
  if (input.value.length < 14) {                    // Valida que no supere 14 caracteres
    input.value += numero;                          // Agrega el número presionado al input
  }
}

/* =====================================
   FUNCIÓN: borrar()
   - Borra el último dígito ingresado en el input
   - Utiliza slice() para eliminar el último carácter
===================================== */
function borrar() {
  const input = document.getElementById("cuenta");
  input.value = input.value.slice(0, -1);           // Quita el último carácter del valor actual
}

/* =====================================
   FUNCIÓN: cerrarModal()
   - Oculta el modal de advertencia
   - Cambia el display a “none”
===================================== */
function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

/* =====================================
   FUNCIÓN: mostrarModal(mensaje)
   - Muestra el modal con un mensaje dinámico
   - Cambia el texto del modal y lo hace visible
===================================== */
function mostrarModal(mensaje) {
  document.getElementById("modal-text").innerText = mensaje; // Inserta el mensaje en el texto del modal
  document.getElementById("modal").style.display = "flex";   // Lo muestra en pantalla
}

/* =====================================
   FUNCIÓN: aceptar()
   - Valida el número de radicado ingresado
   - Si está vacío muestra un modal con advertencia
   - Si tiene contenido, envía el número al servidor (API local)
   - Maneja la respuesta del servidor:
       ✔ Si hay datos válidos → guarda en localStorage y redirige a “detalle.html”
       ✖ Si hay error → muestra modal con mensaje de error
===================================== */
function aceptar() {
    const numeroRadicado = document.getElementById("cuenta").value;  // Obtiene el valor del input

    // Validación: si está vacío muestra advertencia
    if (numeroRadicado.length === 0) {
        mostrarModal("Por favor ingrese un número de radicado.");
        return;
    }

    // Envío de la información al servidor (API en localhost)
    fetch('http://localhost:8080/api/radicado', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ radicado: numeroRadicado }),  // Envía el número de radicado como JSON
    })
    .then(response => {
        // Si la respuesta no es correcta, lanza error
        if (!response.ok) {
            throw new Error('Error en la respuesta del servidor');
        }
        return response.json();   // Convierte la respuesta en JSON
    })
    .then(data => {
        // Si la respuesta es válida (request !== false), guarda los datos y redirige
        if (data.request !== false) {
            localStorage.setItem("detalleRadicado", JSON.stringify(data)); // Guarda la info en localStorage
            window.location.href = "detalle.html";                        // Redirige a la página de detalle
        } else {
            // Si la API devuelve “false” muestra mensaje de error
            mostrarModal("Hubo un error: " + JSON.stringify(data));
        }
    })
    .catch(error => {
        // Maneja errores de conexión u otros problemas en la solicitud
        console.error("Error en la solicitud:", error);
        mostrarModal("Ocurrió un error al consultar el radicado.");
    });

    // Cierra cualquier modal que esté abierto
    cerrarModal();
}

/* =====================================
   FUNCIÓN: cancelar()
   - Redirige al usuario a la página principal (index.html)
===================================== */
function cancelar() {
  window.location.href = "index.html";
}
