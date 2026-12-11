import jwt, { type JwtPayload }  from 'jsonwebtoken';
import type { NextFunction, Request, Response } from "express";
import config from '../config';
import { pool } from '../db';


const auth = () => {
  return async (req: Request, res: Response, next: NextFunction) => {
    //console.log(req.headers.authorization);
    const token = req.headers.authorization;
    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized acccess!",
      });
    } else {
      const decodedToken = jwt.verify(token as string, config.secretKey as string) as JwtPayload;
      const userData = await pool.query(`SELECT * FROM users WHERE email = $1`, [decodedToken.email]);
      console.log(decodedToken);
      console.log(userData.rows[0]);
      if(userData.rows.length === 0) {
        res.status(404).json({
          success: false,
          message: "User not found!",
        });
      }

      if(userData.rows[0].role === "maintainer") {
        res.status(403).json({
          success: false,
          message: "Forbidden!",
        });

      }
     
      next();
    }
  }; // <-- closes the inner async function
}; // <-- added this missing brace to close 'auth'

export default auth;


// 9.2 done