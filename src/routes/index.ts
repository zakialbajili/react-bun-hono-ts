import { Hono } from "hono";
// import middleware validate bodi request
import { validateBody } from "../middlewares/validate.middleware";
import { verifyToken } from "../middlewares/auth.middleware";
// Import schema
import { registerSchema } from "../schemas/auth.schema";
import { loginSchema } from "../schemas/auth.schema";
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
// import controllers
import { register } from "../controllers/registerController";
import { login } from "../controllers/loginController";
import { getUsers, createUser, getUserById, updateUser, deleteUser } from "../controllers/userController";
const router = new Hono()
// route for auth
router.post('/register', validateBody(registerSchema), register)
router.post('/login', validateBody(loginSchema), login)
// route for user
router.get('/users', verifyToken, getUsers)
router.get('/users/:id', verifyToken, getUserById)
router.post('/users', verifyToken, validateBody(createUserSchema), createUser)
router.put('/users/:id', verifyToken, validateBody(updateUserSchema), updateUser)
router.delete('/users/:id', verifyToken, deleteUser)

export const Routes = router