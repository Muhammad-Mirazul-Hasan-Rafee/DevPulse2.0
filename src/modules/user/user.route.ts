import { Router, type NextFunction, type Request, type Response,} from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";


 const router = Router();




router.post("/", userController.createUser);



// get all users

router.get("/", auth(), userController.getAllUsers);

// get single user
router.get("/:id",userController.getSingleUser );

// update user
router.put("/:id",userController.updatUser);

// delete user
router.delete("/:id", userController.deleteUser);

export const userRoute = router;
