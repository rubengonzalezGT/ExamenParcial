// Utilizamos module.exports para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Usamos sequelize.define para definir el modelo "pelicula" y sus atributos
    const Pelicula = sequelize.define("pelicula", {
        idpelicula: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreSeriePelicula: {
            type: Sequelize.STRING
        },
        sinopsis: {
            type: Sequelize.STRING
        },
        actores: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        tipo: {
            type: Sequelize.STRING
        },
        categoria: {
            type: Sequelize.STRING
        },
        añoLanzamiento: {
            type: Sequelize.INTEGER
        },
        restriccionEdad: {
            type: Sequelize.INTEGER
        }
    });

    return Pelicula;
};