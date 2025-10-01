import express from 'express';
import auth from '../middleware/auth.js'
import isAdmin from '../middleware/isAdmin.js'
import { createTask, deleteTask, getAllTask, getTask, updateTask,assignTask } from '../controller/taskController.js';
const router = express.Router()

router.post('/',auth,createTask);
router.get('/',auth,getAllTask);
router.get('/:id',auth,getTask);
router.put('/:id',auth,updateTask);
router.delete('/:id',auth,isAdmin,deleteTask)
router.put('/:id/assign',auth,isAdmin,assignTask)

export default router;