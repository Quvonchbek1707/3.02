import { validation } from "../utils/validation.js";
import { BadRequestError, InternalServerError} from "../utils/error.js";


class UserMiddleware {
    register = (req, res, next) => {
        try {
            const error = validation.registerSchema.validate(req.body);
            if (error){
                throw new BadRequestError(400, error.details[0].message)
            }
            next();
        }catch (error) {
            next(error)
        }
    }
    login = (req, res, next) => {
        try {
            const error = validation.loginSchema.validate(req.body);
            if (error){
                throw new BadRequestError(400, error.details[0].message)
            }
            next();
        }catch (error) {
            next(error)
        }
    }
    files = (req, res, next) => {
        try {
            const error = validation.fileSchema.validate(req.body);
            if (error){
                throw new BadRequestError(400, error.details[0].message)
            }
            next();
        }catch (error) {
            next(error)
        }
    }  
    title = (req, res, next) => {
        try {
            const error = validation.titleSchema.validate(req.body);
            if (error){
                throw new BadRequestError(400, error.details[0].message)
            }
            next();
        }catch (error) {
            next(error)
        }
    }
}

export default new UserMiddleware()


