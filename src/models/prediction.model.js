const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({

    dataId: {
        type: String,
        required: true
    },

    features: {
        type: [Number],
        required: true
    },

    prediction: {
        type: Number,
        required: true
    },

    meta: {
        featureCount: Number,
        source: String
    },

    latencyMs: {
        type: Number
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Prediction", predictionSchema);