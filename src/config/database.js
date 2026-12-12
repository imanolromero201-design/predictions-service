const mongoose = require("mongoose");
const Prediction = require("../models/prediction.model");

async function connectDB() {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        throw new Error("Falta configurar MONGO_URI");
    }

    try {
        await mongoose.connect(uri);
        await Prediction.exists({});
    } catch (error) {
        if (error.code === 13 || error.code === 18) {
            throw new Error("Revisa las credenciales y los permisos de MongoDB en MONGO_URI");
        }
        throw error;
    }

    console.log("Conectado a MongoDB");
}

module.exports = connectDB;
