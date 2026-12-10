const {
    obtenerMuestra,
    solicitarPrediccion
} = require("../services/orchestrator.service");

async function crearEjecucion(req, res) {
    try {
        const muestra = await obtenerMuestra();
        const resultado = await solicitarPrediccion(muestra);

        return res.status(200).json({
            dataId: muestra.dataId,
            predictionId: resultado.predictionId,
            prediction: resultado.prediction,
            timestamp: resultado.timestamp
        });

    } catch (error) {
        console.error("Error al ejecutar el flujo:", error);

        return res.status(502).json({
            message: "No se ha podido completar la ejecución"
        });
    }
}

module.exports = { crearEjecucion };