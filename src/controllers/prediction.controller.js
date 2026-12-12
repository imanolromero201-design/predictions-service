const predictionService = require("../services/prediction.service");
const Prediction = require("../models/prediction.model");
// Consultar características
function getFeatures(req, res) {
    res.json({
        features: predictionService.getFeatures()
    });
}

function getHealth(req,res){
    res.json({
        status:"ok"
    });
}

function getReady(req,res){
    if(!predictionService.isModelReady()){
            return res.status(503).json({ status: "not_ready" });
    }
     return res.json({status:"ok"});
}

// Procesar petición de predicción
async function predict(req, res) {
    try {
        const { features, meta } = req.body || {};

        // NUEVO: comprobar identificador
        if (!meta || typeof meta.dataId !== "string" ||
            !meta.dataId.trim()) {
            return res.status(400).json({
                error: "Falta meta.dataId"
            });
        }

        const inicio = performance.now();
        const prediccion = await predictionService.predict(features);
        const latencyMs = performance.now() - inicio;

        const savedPrediction = await Prediction.create({
            dataId: meta.dataId,
            features: features,
            prediction: prediccion,
            meta: {
                featureCount: features.length,
                source: meta.source || "unknown"
            },
            latencyMs: latencyMs
        });

        res.json({
            predictionId: savedPrediction._id,
            prediction: prediccion
        });

    } catch (error) {
        if (error.status !== 400) {
            console.error("Error al procesar la predicción", {
                name: error.name,
                code: error.code
            });
        }

        res.status(error.status || 500).json({
            error: error.status === 400
                ? error.message
                : "Error al ejecutar la predicción"
        });
    }
}

module.exports = {
    getFeatures,
    getHealth,
    getReady,
    predict
};
