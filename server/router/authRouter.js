import express from 'express'
import {  MyReclamation, NewReclamation, singIn, singUp, updateProfile, getCurrentUser, updatePassword } from '../controllers/auth/auth.js'
import upload from '../MidelWer/multer.js';
import { protect } from '../MidelWer/auth.js';

const router=express.Router()

router.post('/Inscription',singUp)
router.post('/Connexion',singIn)
router.post('/NewReclamation', upload.array('attachment', 1),NewReclamation)
router.get('/getMyReclamation/:id',MyReclamation)
router.get('/me', protect, getCurrentUser)
router.put('/updateProfile', protect, updateProfile)
router.put('/updatePassword', protect, updatePassword)
export default router