import User from "../../Models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import validator from 'validator'
import Ticket from "../../Models/Ticket.js"



export const Reclamation = async (req,res)=>{
    try {
        const Reclamation = await Ticket.find({})
        return res.status(200).json(Reclamation)
    } catch (error) {
        return res.status(500).json({message : 'Cannot get fields'})

    }
}
export const UpdateStatus = async (req,res)=>{
    const {id}=req.params
    try {
    const Reclamation = await Ticket.findOneAndUpdate({_id: id },{ status: 'Résolue' },);
    return res.status(200).json({message:"Reclamation Updated"})
    } 
    catch (error) {
        return res.status(500).json({message : 'Cannot get fields'})

    }
}