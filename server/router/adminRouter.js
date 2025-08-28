import express from 'express'
import { deleteuser, getUser, Reclamation, UpdateStatus, UpdateUSer } from '../controllers/Admin/admin.js'
import { protect } from '../MidelWer/auth.js'

const router=express.Router()

router.get('/Reclamation',Reclamation)
router.put('/UpdateStatus/:id',UpdateStatus)
router.get('/getUser',protect,getUser)
router.delete('/DeleteUser/:id',deleteuser)
router.put('/Update-User/:id',protect,UpdateUSer)
export default router