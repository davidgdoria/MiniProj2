const Sponsor = require('../models/sponsor.model');
const {
    validationResult
} = require('express-validator');
const SponsorMessages = require("../messages/sponsor.messages");

// Only fields that exist in the model can be used as filters (?active=true), unlike Model.find(req.query).
function filterFrom(query) {
    const filter = {};
    if (query.active !== undefined) filter.active = query.active === "true";
    if (query.level) filter.level = String(query.level);
    if (query.animal) filter.animals = String(query.animal);
    return filter;
}

exports.get = (req, res) => {
    Sponsor.find(filterFrom(req.query)).populate("animals", "name group").sort({ name: 1 }).exec((error, sponsors) => {
        if (error) throw error;
        let message = SponsorMessages.success.s2;
        message.body = sponsors;
        return res.status(message.http).send(message);
    });
}

exports.getOne = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Sponsor.findOne({
        _id: req.params.id
    }).populate("animals", "name group").exec((error, sponsor) => {
        if (error) throw error;
        if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        let message = SponsorMessages.success.s2;
        message.body = sponsor;
        return res.status(message.http).send(message);
    });
}

exports.create = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    new Sponsor({
        name: req.body.name,
        type: req.body.type,
        description: req.body.description,
        level: req.body.level,
        annual_value: req.body.annual_value,
        start_date: req.body.start_date,
        end_date: req.body.end_date || null,
        contacts: req.body.contacts,
        logo: req.body.logo,
        animals: req.body.animals,
        active: req.body.active !== false
    }).save((error, sponsor) => {
        if (error) return res.status(406).send([{ msg: error.message }]);
        let message = SponsorMessages.success.s0;
        message.body = sponsor;
        return res.header("location", "/sponsors/" + sponsor._id).status(message.http).send(message);
    });
}

exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    delete req.body._id;
    Sponsor.findOneAndUpdate({
        _id: req.params.id
    }, {
        $set: req.body
    }, {
        new: true,
        runValidators: true
    }, (error, sponsor) => {
        if (error) return res.status(406).send([{ msg: error.message }]);
        if (!sponsor) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        let message = SponsorMessages.success.s1;
        message.body = sponsor;
        return res.status(message.http).send(message);
    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Sponsor.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) throw error;
        if (result.deletedCount <= 0) return res.status(SponsorMessages.error.e0.http).send(SponsorMessages.error.e0);
        return res.status(SponsorMessages.success.s3.http).send(SponsorMessages.success.s3);
    });
}
