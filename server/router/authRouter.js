import express from 'express'
import {  MyReclamation, NewReclamation, singIn, singUp } from '../controllers/auth/auth.js'
import upload from '../MidelWer/multer.js';

const router=express.Router()

router.post('/Inscription',singUp)
router.post('/Connexion',singIn)
router.post('/NewReclamation', upload.array('attachment', 1),NewReclamation)
router.get('/getMyReclamation/:id',MyReclamation)
export default router