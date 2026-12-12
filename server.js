require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/database");

const predictionService = require(
    "./src/services/prediction.service"
)

const PORT = process.env.PORT || 3002;

async function iniciar() {

    // Conectar con MongoDB
    await connectDB();

    // Inicializar modelo antes de aceptar peticiones
    await predictionService.initModel();

    // Arrancar servidor HTTP
    app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
    });
}

iniciar().catch(error => {
    console.error("Error al iniciar el servidor:", error);
    process.exit(1);
});