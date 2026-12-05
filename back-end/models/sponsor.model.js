const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const sponsorSchema = new Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ["empresa", "ONG", "instituição", "particular"], required: true },
    description: String,
    level: { type: String, enum: ["bronze", "prata", "ouro"], required: true },
    annual_value: { type: Number, min: 0, required: true },
    start_date: { type: Date, required: true },
    end_date: { type: Date, default: null },
    contacts: {
        email: { type: String, required: true },
        phone: String,
        website: String
    },
    logo: String,
    animals: [{
        type: String,
        ref: CONFIG.mongodb.collections.animal
    }],
    registration_date: { type: Date, default: Date.now },
    active: { type: Boolean, default: true }
});

module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.sponsor, sponsorSchema);
