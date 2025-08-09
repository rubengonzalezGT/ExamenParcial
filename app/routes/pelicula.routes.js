module.exports = app => {
    const peliculas = require("../controllers/pelicula.controller.js");
    var router = require("express").Router();
    // Create a new movie
    router.post("/create/", peliculas.create);
    // Retrieve all movies
    router.get("/", peliculas.findAll);
    // Retrieve a single movie with nombreSeriePelicula
    // Retrieve a single movie with id
    router.get("/:id", peliculas.findOne);
    // Update a movie with id
    router.put("/update/:id", peliculas.update);
    // Delete a movie with id
    router.delete("/delete/:id", peliculas.delete);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/peliculas", router);
};