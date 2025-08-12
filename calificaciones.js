/* =====================================
   CONFIGURACIÓN DE SUPABASE
   - URL y API Key del proyecto
   - Conexión al cliente de Supabase
===================================== */
const SUPABASE_URL = "https://dtfaitrmqzpvptodtcit.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZmFpdHJtcXpwdnB0b2R0Y2l0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2NzM5ODgsImV4cCI6MjA2NTI0OTk4OH0.bhc8e-4fcLUns-w3u6FrKqYjU7FTozz-W0UyuXGGQ4I"; // ← y esto también

const { createClient } = supabase;
const supa = createClient(SUPABASE_URL, SUPABASE_KEY);

/* =====================================
   VARIABLES GLOBALES
   - puntuacion: valor seleccionado por el usuario (1 a 5)
   - estrellas: colección de los elementos HTML con clase ".estrella"
   - valor: elemento donde se muestra el puntaje numérico (ej. 3/5)
   - modal: modal de confirmación que se muestra tras enviar la calificación
===================================== */
let puntuacion = 0;
const estrellas = document.querySelectorAll(".estrella");
const valor = document.getElementById("valor");
const modal = document.getElementById("modal");

/* =====================================
   FUNCIÓN: actualizarEstrellas(puntos)
   - Cambia el color de las estrellas según la calificación seleccionada
   - Actualiza el texto (x/5)
===================================== */
function actualizarEstrellas(puntos) {
  estrellas.forEach((estrella, i) => {
    estrella.style.color = i < puntos ? "#FFD700" : "#ccc";
  });
  valor.innerText = `${puntos}/5`;
}

/* =====================================
   EVENTOS: clic en cada estrella
   - Cambia la puntuación global
   - Llama a actualizarEstrellas para mostrar el cambio visual
===================================== */
estrellas.forEach((estrella, index) => {
  estrella.addEventListener("click", () => {
    puntuacion = index + 1;
    actualizarEstrellas(puntuacion);
  });
});

/* =====================================
   FUNCIÓN: aceptar()
   - Valida si el usuario seleccionó una calificación
   - Llama a enviarCalificacion() para guardar en Supabase
   - Muestra el modal si se guarda correctamente
===================================== */
function aceptar() {
  if (puntuacion === 0) {
    alert("Por favor selecciona una calificación.");
    return;
  }
  enviarCalificacion(puntuacion).then(success => {
    if (success) {
      modal.classList.remove("oculto");
    } else {
      alert("No se pudo guardar tu calificación. Intenta de nuevo.");
    }
  });
}

/* =====================================
   FUNCIÓN: cancelar()
   - Redirige al usuario de vuelta al index.html
===================================== */
function cancelar() {
  window.location.href = "index.html";
}

/* =====================================
   FUNCIÓN: cerrarModal()
   - Oculta el modal
   - Reinicia la puntuación y las estrellas
===================================== */
function cerrarModal() {
  modal.classList.add("oculto");
  puntuacion = 0;
  actualizarEstrellas(puntuacion);
}

/* =====================================
   FUNCIÓN: enviarCalificacion(valor)
   - Envía la calificación seleccionada a la base de datos Supabase
   - Genera fecha y hora actual
   - Hace una petición POST a la tabla "calificaciones"
   - Retorna true si fue exitoso, false si ocurrió un error
===================================== */
function enviarCalificacion(valor) {
  const ahora = new Date();
  const fecha = ahora.toISOString().split("T")[0];  // Fecha en formato YYYY-MM-DD
  const hora = ahora.toTimeString().split(" ")[0];  // Hora en formato HH:MM:SS

  console.log("📤 Enviando calificación:", { valor, fecha, hora });

  return fetch(`${SUPABASE_URL}/rest/v1/calificaciones`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    },
    body: JSON.stringify({
      puntuacion: valor,
      fecha: fecha,
      hora: hora
    })
  })
  .then(async res => {
    console.log("📥 Respuesta Supabase:", res.status);
    const texto = await res.text();
    console.log("📄 Detalles:", texto);

    if (!res.ok) {
      throw new Error("Error al insertar en Supabase");
    }

    return true;
  })
  .catch(err => {
    console.error("❌ Error al enviar calificación:", err);
    return false;
  });
}
