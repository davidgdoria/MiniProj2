const Expert = require('../models/expert.model');
const {
    validationResult
} = require('express-validator');
const ExpertMessages = require("../messages/expert.messages");
const Question = require("../models/question.model");

// Only fields that exist in the model can be used as filters (?active=true), unlike Model.find(req.query).
function filterFrom(query) {
    const filter = {};
    if (query.active !== undefined) filter.active = query.active === "true";
    if (query.group) filter.group = String(query.group);
    if (query.validates_questions !== undefined) filter.validates_questions = query.validates_questions === "true";
    if (query.animal) filter.animals = String(query.animal);
    return filter;
}

exports.get = (req, res) => {
    Expert.find(filterFrom(req.query)).populate("animals", "name group").sort({ name: 1 }).exec((error, experts) => {
        if (error) throw error;
        let message = ExpertMessages.success.s2;
        message.body = experts;
        return res.status(message.http).send(message);
    });
}

exports.getOne = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.findOne({
        _id: req.params.id
    }).populate("animals", "name group").exec((error, expert) => {
        if (error) throw error;
        if (!expert) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        let message = ExpertMessages.success.s2;
        message.body = expert;
        return res.status(message.http).send(message);
    });
}

exports.create = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    new Expert({
        name: req.body.name,
        title: req.body.title,
        institution: req.body.institution,
        group: req.body.group,
        specialty: req.body.specialty,
        description: req.body.description,
        contacts: req.body.contacts,
        photo: req.body.photo,
        animals: req.body.animals,
        validates_questions: req.body.validates_questions === true
    }).save((error, expert) => {
        if (error) return res.status(406).send([{ msg: error.message }]);
        let message = ExpertMessages.success.s0;
        message.body = expert;
        return res.header("location", "/experts/" + expert._id).status(message.http).send(message);
    });
}

exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    delete req.body._id;
    Expert.findOneAndUpdate({
        _id: req.params.id
    }, {
        $set: req.body
    }, {
        new: true,
        runValidators: true
    }, (error, expert) => {
        if (error) return res.status(406).send([{ msg: error.message }]);
        if (!expert) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        let message = ExpertMessages.success.s1;
        message.body = expert;
        return res.status(message.http).send(message);
    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Expert.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) throw error;
        if (result.deletedCount <= 0) return res.status(ExpertMessages.error.e0.http).send(ExpertMessages.error.e0);
        Question.updateMany({ validated_by: req.params.id }, { $set: { validated_by: null } }, () => {});
        return res.status(ExpertMessages.success.s3.http).send(ExpertMessages.success.s3);
    });
}
