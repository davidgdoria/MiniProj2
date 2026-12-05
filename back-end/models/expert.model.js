const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const expertSchema = new Schema({
    name: { type: String, required: true },
    title: { type: String, enum: ["Prof. Doutor(a)", "Doutor(a)", "Mestre", "Doutorando(a)"], required: true },
    institution: { type: String, required: true },
    group: { type: String, required: true },
    specialty: { type: String, required: true },
    description: String,
    contacts: {
        email: { type: String, required: true },
        orcid: String,
        website: String
    },
    photo: String,
    animals: [{
        type: String,
        ref: CONFIG.mongodb.collections.animal
    }],
    validates_questions: { type: Boolean, default: false },
    registration_date: { type: Date, default: Date.now },
    active: { type: Boolean, default: true }
});

module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.expert, expertSchema);
