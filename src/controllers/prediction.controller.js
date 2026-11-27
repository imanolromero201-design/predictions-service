const predictionService = require("../services/prediction.service");

// Comprobar estado básico del servidor (Health)
function getHealth(req, res) {
  res.status(200).json({
    status: "UP"
  });
}

// Comprobar si el modelo está cargado y listo (Ready)
function getReady(req, res) {
  if (predictionService.isReady()) {
    return res.status(200).json({
      status: "READY",
      modelLoaded: true
    });
  }

  return res.status(503).json({
    status: "NOT_READY",
    modelLoaded: false
  });
}

// Consultar características (ya lo tenías)
function getFeatures(req, res) {
  res.json({
    features: predictionService.getFeatures()
  });
}

// Procesar petición de predicción (ya lo tenías)
async function predict(req, res) {
  try {
    const { features } = req.body || {};
    const prediccion = await predictionService.predict(features);
    res.json({
      prediction: prediccion
    });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({
      error: error.status === 400
        ? error.message
        : "Error al ejecutar la predicción"
    });
  }
}

module.exports = {
  getHealth,
  getReady,
  getFeatures,
  predict
};