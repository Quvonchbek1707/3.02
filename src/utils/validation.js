import Joi from "joi"
class Vailadions {
    registerSchema = Joi.object({
        username: Joi.string().alphanum().required(),
        email: Joi.string().email().required(),
        password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,20}$')).required()
    });
    loginSchema = Joi.object({
        username: Joi.string().alphanum().required(),
        password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,20}$')).required()
    });
    fileSchema = Joi.object({
        title: Joi.string().min(3).max(30).required(),
        user_id: Joi.number().required()

    })
}

export default new Vailadions()