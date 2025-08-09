// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Pelicula = db.peliculas;
const Op = db.Sequelize.Op;

// Create and Save a new Client
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.nombreSeriePelicula) {
        res.status(400).send({
            message: "El contenido no puede estar vacio"
        });
        return;
    }

    // Create a Client, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const pelicula = {
        nombreSeriePelicula: req.body.nombreSeriePelicula,
        sinopsis: req.body.sinopsis,
        actores: req.body.actores, 
        duracion: req.body.duracion,
        tipo: req.body.tipo,
        categoria: req.body.categoria,
        añoLanzamiento: req.body.añoLanzamiento,
        restriccionEdad: req.body.restriccionEdad
    };

    // Crea una nueva pelicula en la base de datos
    Pelicula.create(pelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Algún error ocurrió mientras se creaba la pelicula."
            });
        });
};

// Obtener todas las peliculas de la base de datos.
exports.findAll = (req, res) => {
    const nombreSeriePelicula = req.query.nombreSeriePelicula;
    var condition = nombreSeriePelicula ? { nombreSeriePelicula: { [Op.iLike]: `%${nombreSeriePelicula}%` } } : null;

    Pelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Algún error ocurrió mientras se recuperaban las peliculas."
            });
        });
};

// Encontrar pelicula por id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Pelicula.findByPk(idpelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Pelicula with id=" + id
            });
        });
};


// Encontrar pelicula por nombre
exports.findOne = (req, res) => {
    const nombreSeriePelicula = req.params.nombreSeriePelicula;

    Pelicula.findOne(nombreSeriePelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Pelicula with id=" + nombreSeriePelicula
            });
        });
};


// Actualizar pelicula por id
exports.update = (req, res) => {
    const id = req.params.id;

    Pelicula.update(req.body, {
        where: { idpelicula: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Pelicula fue actualizada satisfactoriamente."
                });
            } else {
                res.send({
                    message: `No se puede actualizar pelicula con la id=${id}. Quiza el pelicula no fue encontrado o el body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar la pelicula id=" + id
            });
        });
};

// Eliminar pelicula por id
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Pelicula.destroy({
        where: { idpelicula: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "La pelicula fue eliminada satisfactoriamente!"
                });
            } else {
                res.send({
                    message: `No se puede eliminar la pelicula con la id=${id}. La pelicula no fue encontrada!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Tutorial with id=" + id
            });
        });
};

