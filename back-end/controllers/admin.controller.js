// The book's checkAuth only confirms there is a session; writing sponsors and experts also requires an administrator.
exports.checkAdmin = (req, res, callback) => {
    if (!req.user || req.user.type !== "admin")
        return res.status(403).send({ http: 403, code: "Forbidden", type: "error" });
    return callback();
}
