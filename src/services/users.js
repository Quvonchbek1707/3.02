import pool from "../database/config.js"
import bcrypt from "bcrypt"
import {extname, join} from "path"
import {comparePassword, hashPassword} from "../utils/bcrypt.js"
import JWT from "jsonwebtoken"
import {ConflictError, InternalServerError, NotFoundError} from "../utils/error.js"

class UserServices{
    async register(payload){
        const {username, email, password} = payload
        const existUser = await pool.query("select * from users where username = $1 or email = $2", [username, email]);
        if(existUser.rows.length){
            return res.status(409).json({
                status: 409,
                message: "User already exists"
            })
        }
        const passHash= await bcrypt.hash(password, 10)
        let newUser = await pool.query("insert into users(username, email, password) values($1, $2, $3) returning *", 
            [username, email, passHash]
        )
        let id = newUser.rows[0].id
        return {
            success: true,
            message: "user registered",
            accessToken: JWT.sign({id, username}, process.env.SECRETKEY)
        }
    }

    async login(req, res, next){

    }

    async getAllUsers(){
        const users = await pool.query("select id, username, avatar from users")
        return users.rows
    }
}


   
             
   

export default new UserServices();