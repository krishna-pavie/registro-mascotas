const express = require("express");

const cors = require("cors");

const fs = require("fs");

const app = express();

const PORT = 3000;


// MIDDLEWARES

app.use(express.json());

app.use(cors());


// LEER JSON
function leerMascotas() {

  const data =
    fs.readFileSync(
      "mascotas.json",
      "utf8"
    );

  return JSON.parse(data);

}


// GUARDAR JSON
function guardarMascotas(mascotas) {

  fs.writeFileSync(
    "mascotas.json",
    JSON.stringify(
      mascotas,
      null,
      2
    )
  );

}


/*
====================================
GET TODAS
====================================
*/

app.get("/mascotas", (req, res) => {

  try {

    const mascotas =
      leerMascotas();

    res.json(mascotas);

  }

  catch (error) {

    res.status(500).json({
      error:
        "Error leyendo mascotas"
    });

  }

});


/*
====================================
GET POR NOMBRE
====================================
*/

app.get(
  "/mascotas/nombre/:nombre",
  (req, res) => {

    try {

      const mascotas =
        leerMascotas();

      const mascota =
        mascotas.find(
          m =>
            m.nombre.toLowerCase()
            ===
            req.params.nombre.toLowerCase()
        );

      if (!mascota) {

        return res.status(404).json({
          error:
            "Mascota no encontrada"
        });

      }

      res.json(mascota);

    }

    catch (error) {

      res.status(500).json({
        error:
          "Error buscando mascota"
      });

    }

  }
);


/*
====================================
GET POR RUT
====================================
*/

app.get(
  "/mascotas/rut/:rut",
  (req, res) => {

    try {

      const mascotas =
        leerMascotas();

      const resultado =
        mascotas.filter(
          m => m.rut === req.params.rut
        );

      res.json(resultado);

    }

    catch (error) {

      res.status(500).json({
        error:
          "Error buscando rut"
      });

    }

  }
);


/*
====================================
POST
====================================
*/

app.post("/mascotas", (req, res) => {

  try {

    const mascotas =
      leerMascotas();

    const nuevaMascota =
      req.body;

    mascotas.push(nuevaMascota);

    guardarMascotas(mascotas);

    res.status(201).json({
      mensaje:
        "Mascota agregada"
    });

  }

  catch (error) {

    res.status(500).json({
      error:
        "Error agregando mascota"
    });

  }

});


/*
====================================
DELETE POR NOMBRE
====================================
*/

app.delete(
  "/mascotas/nombre/:nombre",
  (req, res) => {

    try {

      let mascotas =
        leerMascotas();

      mascotas =
        mascotas.filter(
          m =>
            m.nombre.toLowerCase()
            !==
            req.params.nombre.toLowerCase()
        );

      guardarMascotas(mascotas);

      res.json({
        mensaje:
          "Mascota eliminada"
      });

    }

    catch (error) {

      res.status(500).json({
        error:
          "Error eliminando mascota"
      });

    }

  }
);


/*
====================================
DELETE POR RUT
====================================
*/

app.delete(
  "/mascotas/rut/:rut",
  (req, res) => {

    try {

      let mascotas =
        leerMascotas();

      mascotas =
        mascotas.filter(
          m => m.rut !== req.params.rut
        );

      guardarMascotas(mascotas);

      res.json({
        mensaje:
          "Mascotas eliminadas"
      });

    }

    catch (error) {

      res.status(500).json({
        error:
          "Error eliminando mascotas"
      });

    }

  }
);


/*
====================================
INICIAR SERVIDOR
====================================
*/

app.listen(PORT, () => {

  console.log(
    `Servidor corriendo en puerto ${PORT}`
  );

});