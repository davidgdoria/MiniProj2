const express = require('express');
let router = express.Router();
const ExpertController = require('../controllers/expert.controller');
const {
    body,
    param
} = require('express-validator');
const AuthController = require("../controllers/auth.controller");
const AdminController = require("../controllers/admin.controller");

const validation = [
    body('name').isString().trim().not().isEmpty(),
    body('title').isIn(["Prof. Doutor(a)", "Doutor(a)", "Mestre", "Doutorando(a)"]),
    body('institution').isString().trim().not().isEmpty(),
    body('group').isString().trim().not().isEmpty(),
    body('specialty').isString().trim().not().isEmpty(),
    body('description').optional().isString().isLength({ max: 600 }),
    body('contacts.email').isEmail(),
    body('contacts.orcid').optional({ checkFalsy: true }).matches(/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/),
    body('contacts.website').optional({ checkFalsy: true }).isURL(),
    body('photo').optional({ checkFalsy: true }).isURL(),
    body('animals').optional().isArray(),
    body('animals.*').isMongoId(),
    body('validates_questions').optional().isBoolean()
];

// Reading is public (animal page); writing requires an administrator.
router.route('/')
    .get(ExpertController.get)
    .post(AuthController.checkAuth, AdminController.checkAdmin, validation, ExpertController.create);

router.route('/:id')
    .get([param("id").isMongoId()], ExpertController.getOne)
    .put(AuthController.checkAuth, AdminController.checkAdmin, [param("id").isMongoId(), ...validation], ExpertController.update)
    .delete(AuthController.checkAuth, AdminController.checkAdmin, [param("id").isMongoId()], ExpertController.delete);

module.exports = router;
