import express from 'express';
import auth from '../middleware/auth.js';
import isAdmin from '../middleware/isAdmin.js';
import { deleteUser, getUsers } from '../controller/usersController.js';

const router = express.Router()

router.get('/',auth,isAdmin,getUsers)
router.delete('/:id',auth,isAdmin,deleteUser)


export default router;