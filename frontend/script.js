const API =
  "http://localhost:3000";

const resultado =
  document.getElementById("resultado");

async function obtenerMascotas() {

  try {

    const response =
      await axios.get(
        `${API}/mascotas`
      );

    mostrarMascotas(response.data);

  }

  catch (error) {

    alert(
      "Error obteniendo mascotas"
    );

  }

}

function mostrarMascotas(mascotas) {

  resultado.innerHTML = "";

  mascotas.forEach(mascota => {

    resultado.innerHTML += `

      <div class="card">

        <h3>
          🐱 ${mascota.nombre}
        </h3>

        <p>
          Rut:
          ${mascota.rut}
        </p>

        <button
          onclick="
            eliminarMascota(
              '${mascota.nombre}'
            )
          "
        >
          Eliminar
        </button>

      </div>

    `;

  });

}

async function eliminarMascota(nombre) {

  try {

    await axios.delete(
      `${API}/mascotas/nombre/${nombre}`
    );

    alert(
      "Mascota eliminada"
    );

    obtenerMascotas();

  }

  catch (error) {

    alert(
      "Error eliminando mascota"
    );

  }

}


async function agregarMascota() {

  const nombre =
    document.getElementById(
      "nombre"
    ).value;

  const rut =
    document.getElementById(
      "rut"
    ).value;

  // VALIDACIÓN

  if (!nombre || !rut) {

    alert(
      "Completa todos los campos"
    );

    return;

  }

  try {

    await axios.post(
      `${API}/mascotas`,
      {
        nombre,
        rut
      }
    );

    alert(
      "Mascota agregada"
    );

    // LIMPIAR INPUTS

    document.getElementById(
      "nombre"
    ).value = "";

    document.getElementById(
      "rut"
    ).value = "";

    obtenerMascotas();

  }

  catch (error) {

    alert(
      "Error agregando mascota"
    );

  }

}

async function buscarMascota() {

  const valor =
    document.getElementById(
      "buscarNombre"
    ).value;

  try {

    // SI TIENE GUION → BUSCAR POR RUT

    if (valor.includes("-")) {

      const response =
        await axios.get(
          `${API}/mascotas/rut/${valor}`
        );

      mostrarMascotas(response.data);

    }

    // SI NO → BUSCAR POR NOMBRE

    else {

      const response =
        await axios.get(
          `${API}/mascotas/nombre/${valor}`
        );

      mostrarMascotas([
        response.data
      ]);

    }

  }

  catch (error) {

    alert(
      "Mascota no encontrada"
    );

  }

}