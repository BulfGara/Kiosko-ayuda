/* =====================================
   EVENTO PRINCIPAL: DOMContentLoaded
   - Espera a que el HTML esté cargado.
   - Recupera los datos guardados en localStorage 
     (bajo la clave "detalleRadicado").
   - Si hay datos, los muestra en la página.
   - Si no, muestra un mensaje indicando que no hay información.
===================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Obtiene el objeto guardado en localStorage y lo convierte a JSON
  const data = JSON.parse(localStorage.getItem("detalleRadicado"));

  // Selecciona el contenedor donde se mostrará la información
  const contenedor = document.getElementById("info-pqrs");

  // Si no hay datos en localStorage, muestra mensaje y detiene ejecución
  if (!data) {
    contenedor.innerHTML = "<p>No se encontraron datos del radicado.</p>";
    return;
  }

  // Muestra la información completa en consola (para depuración)
  console.log("Respuesta completa:", data);

  // Inserta dinámicamente los datos del radicado en la página
  contenedor.innerHTML = `
    <p><strong>📄 Radicado:</strong> ${data.id_radicado}</p>
    <p><strong>🗓️ Fecha:</strong> ${data.radicado_fecha}</p>
    <p><strong>📌 Estado:</strong> ${data.tipo_documental}</p>
    <p><strong>💬 Asunto:</strong> ${data.radicado_asunto}</p>
    <p><strong>👤 Nombre:</strong> ${data.personas_nombre} ${data.personas_apellidos}</p>
    <p><strong>📧 Correo:</strong> ${data.personas_email}</p>
    <p><strong>📍 Ciudad:</strong> ${data.ciudad}, ${data.departamento}</p>
    <p><strong>📄 Archivo:</strong> <a href="${data.ruta_archivo}" target="_blank">Ver PDF</a></p>
    <br/>
    <!-- Campo de texto para enviar la información a un correo -->
    <label for="correo">Enviar copia a este correo:</label>
    <input type="email" id="correo" placeholder="usuario@ejemplo.com" />
  `;
});

/* =====================================
   FUNCIÓN: enviarPorCorreo()
   - Obtiene los datos guardados en localStorage.
   - Valida si el usuario escribió un correo en el input.
   - Muestra un mensaje (alert) simulando el envío de correo.
   - NOTA: Actualmente NO envía un correo real,
     es solo una simulación.
===================================== */
function enviarPorCorreo() {
  // Recupera la información del radicado guardada en localStorage
  const data = JSON.parse(localStorage.getItem("detalleRadicado"));

  // Obtiene el valor del correo ingresado por el usuario
  const correo = document.getElementById("correo").value;

  // Si no hay correo ingresado, muestra un aviso y detiene ejecución
  if (!correo) {
    alert("Por favor ingrese un correo válido.");
    return;
  }

  // Simula el envío mostrando un mensaje en pantalla
  alert(`📧 Se enviaría al correo: ${correo}\n(Radicado: ${data.id_radicado})`);
}
