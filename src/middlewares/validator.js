import { body, validationResult } from "express-validator";

export const runValidations = (validations) => {
    return async (req, res, next) => {
        for (const validation of validations) {
            await validation.run(req);
        }

        const errors = validationResult(req);
        if (errors.isEmpty()) return next();

        return res.status(400).json({ status: "Error", errors: errors.array() });
    };
};

export const insertarUsuarioValidator = [
    body("rolId")
        .notEmpty().withMessage("El rolId es obligatorio")
        .isInt({ min: 1 }).withMessage("El rolId debe ser un número válido"),

    body("nombreUsuario")
        .trim()
        .notEmpty().withMessage("El nombre de usuario es obligatorio")
        .isLength({ min: 3, max: 50 }).withMessage("El nombre de usuario debe tener entre 3 y 50 caracteres"),

    body("clave")
        .notEmpty().withMessage("La clave es obligatoria")
        .isLength({ min: 6 }).withMessage("La clave debe tener al menos 6 caracteres"),

    body("confirmar_clave")
        .optional()
        .custom((value, { req }) => value === req.body.clave)
        .withMessage("Las claves no coinciden"),

    body("nombre")
        .trim()
        .notEmpty().withMessage("El nombre es obligatorio")
        .isLength({ max: 100 }).withMessage("El nombre no debe exceder 100 caracteres"),

    body("apellido")
        .trim()
        .notEmpty().withMessage("El apellido es obligatorio")
        .isLength({ max: 100 }).withMessage("El apellido no debe exceder 100 caracteres"),

    body("correo")
        .optional()
        .isEmail().withMessage("El correo no es válido")
        .isLength({ max: 255 }).withMessage("El correo no debe exceder 255 caracteres"),
];
export const insertarPublicacionValidator = [
    body("titulo")
        .notEmpty().withMessage("El título es obligatorio")
        .isLength({ min: 3, max: 200 }).withMessage("El título debe tener entre 3 y 200 caracteres"),

    body("descripcion")
        .optional()
        .isLength({ max: 5000 }).withMessage("La descripción no debe exceder 5000 caracteres"),

    body("usuarioId")
        .notEmpty().withMessage("El usuarioId es obligatorio")
        .isInt({ min: 1 }).withMessage("El usuarioId debe ser un número válido"),
];

export const insertarComentarioValidator = [
    body("publicacionId")
        .notEmpty().withMessage("El publicacionId es obligatorio")
        .isInt({ min: 1 }).withMessage("El publicacionId debe ser un número válido"),

    body("comentario")
        .notEmpty().withMessage("El comentario es obligatorio")
        .isLength({ min: 3 }).withMessage("El comentario debe tener al menos 3 caracteres"),

    body("usuarioId")
        .notEmpty().withMessage("El usuarioId es obligatorio")
        .isInt({ min: 1 }).withMessage("El usuarioId debe ser un número válido"),
];