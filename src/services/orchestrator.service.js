const { randomUUID } = require("node:crypto");
async function obtenerMuestra() {
    const respuesta = await fetch(process.env.ACQUISITION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({})
    });

    if (!respuesta.ok) {
        throw new Error(`Adquisición respondió con HTTP ${respuesta.status}`);
    }

    return await respuesta.json();
}
async function solicitarPrediccion(muestra) {
    const respuesta = await fetch(process.env.PREDICTION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            features: muestra.features,
            meta: {
                dataId: muestra.dataId,
                source: "orchestrator",
                correlationId: randomUUID()
            }
        })
    });

    if (!respuesta.ok) {
        throw new Error(`Predicción respondió con HTTP ${respuesta.status}`);
    }

    return await respuesta.json();
}
module.exports = { obtenerMuestra, solicitarPrediccion };