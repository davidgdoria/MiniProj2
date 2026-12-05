const express = require('express');
let router = express.Router();
const SponsorController = require('../controllers/sponsor.controller');
const {
    body,
    param
} = require('express-validator');
const AuthController = require("../controllers/auth.controller");
const AdminController = require("../controllers/admin.controller");

const validation = [
    body('name').isString().trim().not().isEmpty().isLength({ max: 80 }),
    body('type').isIn(["empresa", "ONG", "instituição", "particular"]),
    body('description').optional().isString().isLength({ max: 200 }),
    body('level').isIn(["bronze", "prata", "ouro"]),
    body('annual_value').isFloat({ min: 0 }),
    body('start_date').isISO8601(),
    body('end_date').optional({ nullable: true, checkFalsy: true }).isISO8601()
        .custom((end, { req }) => new Date(end) >= new Date(req.body.start_date)).withMessage("A data de fim tem de ser posterior à de início"),
    body('contacts.email').isEmail(),
    body('contacts.phone').optional({ checkFalsy: true }).matches(/^[0-9]{9}$/),
    body('contacts.website').optional({ checkFalsy: true }).isURL(),
    body('logo').optional({ checkFalsy: true }).isURL(),
    body('animals').isArray({ min: 1 }).withMessage("O patrocinador tem de apoiar pelo menos um animal"),
    body('animals.*').isMongoId()
];

// Reading is public (home page and animal page); writing requires an administrator.
router.route('/')
    .get(SponsorController.get)
    .post(AuthController.checkAuth, AdminController.checkAdmin, validation, SponsorController.create);

router.route('/:id')
    .get([param("id").isMongoId()], SponsorController.getOne)
    .put(AuthController.checkAuth, AdminController.checkAdmin, [param("id").isMongoId(), ...validation], SponsorController.update)
    .delete(AuthController.checkAuth, AdminController.checkAdmin, [param("id").isMongoId()], SponsorController.delete);

module.exports = router;
