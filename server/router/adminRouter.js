import express from 'express'
import { Reclamation, UpdateStatus } from '../controllers/Admin/admin.js'

const router=express.Router()

router.get('/Reclamation',Reclamation)
router.put('/UpdateStatus/:id',UpdateStatus)
export default router