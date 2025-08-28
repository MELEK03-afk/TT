import User from "../../Models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import validator from 'validator'
import Ticket from "../../Models/Ticket.js"
import nodemailer from "nodemailer"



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
    const {status,email}=req.body
    try {
    const updatedTicket = await Ticket.findOneAndUpdate(
      { _id: id },
      { status: status }
       );
    if (email) {
      SendEmail(email,status, id);
    }
    return res.status(200).json({message:"Reclamation Updated"})
    } 
    catch (error) {
        return res.status(500).json({message : 'Cannot get fields'})

    }
}

export const getUser = async(req,res)=>{    
    if (req.user.role !== "Owner" && req.user.role !== "Admin" ) {
        return res.status(500).json({message : "You don't have access to do that"})
    }
    try {
        const users= await User.find()        
        return res.status(200).json(users)
    } catch (error) {
        console.log(error);
        return res.status(404).json({Message:"Internal server error",error})
    }
}
export const deleteuser = async (req , res) => {
    if (req.user.role !== "Owner" && req.user.role !== "Admin" ) {
        return res.status(500).json({message : "You don't have access to do that"})
    }
    const { id } = req.params
    try {
        const user = await User.findById(id)
        await user.deleteOne({_id : id})
        return res.status(200).json({message : 'User deleted'})
    } catch (error) {
        console.log(error)
        res.status(500).json({message : 'Internal server error'})
    }
}

export const UpdateUSer = async(req,res) =>{
    if (req.user.role !== "Admin") {
        return res.status(500).json({message : "You don't have access to do that"})
    }
    const {id}=req.params
    const {role}=req.body
    try {
        await User.updateOne({ _id: id }, { $set: { role } });
        res.status(200).json({Message:"Updatet"})
    } catch (error) {
        console.log(error)
    }

}


function SendEmail(recipientEmail, newStatus, ticketId) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'meleksaket2003@gmail.com',
      pass: 'ghqx emfa jzan lvrn' 
    }
  });

  const normalizedStatus = (newStatus || '').toString().toLowerCase();
  const statusColorMap = {
    resolved: '#10b981',
    completed: '#10b981',
    done: '#10b981',
    'in progress': '#3b82f6',
    processing: '#3b82f6',
    pending: '#f59e0b',
    open: '#f59e0b',
    rejected: '#ef4444',
    cancelled: '#ef4444',
    closed: '#6b7280'
  };
  const badgeColor = statusColorMap[normalizedStatus] || '#0f766e';
  const badgeBg = `${badgeColor}20`;
  const brandColor = 'black';
  const ticketUrlBase = process.env.CLIENT_TICKET_URL || process.env.APP_URL || '';
  const ticketUrl = ticketId && ticketUrlBase ? `${ticketUrlBase.replace(/\/$/, '')}/ticket/${ticketId}` : '';

  const mailOptions = {
    from: `"Tunisie Telecom" <${process.env.SMTP_USER}>`,
    to: recipientEmail,
    subject: 'Your ticket status has been updated',
    html: `
      <div style="background:#f7f7f8;padding:24px 0;font-family:Arial,Helvetica,sans-serif;color:#111;">
        <div style="max-width:840px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">
          <div style="background:${brandColor};padding:16px 20px;color:#ffffff;">
            <div style="font-size:18px;font-weight:700;letter-spacing:.3px;">Tunisie Telecom</div>
            <div style="font-size:12px;opacity:.9;">Customer Care Notification</div>
          </div>

          <div style="padding:24px 20px 8px 20px;">
            <h2 style="margin:0 0 12px 0;font-size:20px;line-height:1.4;color:#0b1320;">Your reclamation status was updated</h2>
            ${ticketId ? `<p style="margin:0 0 8px 0;font-size:14px;color:#374151;"><strong style=\"color:#111827;\">Ticket ID:</strong> ${ticketId}</p>` : ''}
            <div style="margin:12px 0 16px 0;">
              <span style="display:inline-block;font-size:12px;font-weight:700;color:${badgeColor};background:${badgeBg};padding:6px 10px;border-radius:999px;border:1px solid ${badgeColor};text-transform:uppercase;letter-spacing:.5px;">${newStatus}</span>
            </div>
            <p style="margin:0 0 10px 0;font-size:14px;color:#374151;">Our team has reviewed your request. We will notify you if there are further updates.</p>
          </div>

          ${ticketUrl ? `
          <div style="padding:0 20px 20px 20px;">
            <a href="${ticketUrl}" style="display:inline-block;background:${brandColor};color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:14px;font-weight:700;">View your ticket</a>
          </div>
          ` : ''}

          <div style="padding:16px 20px;border-top:1px solid #e5e7eb;background:#fafafa;">
            <p style="margin:0 0 4px 0;font-size:12px;color:#6b7280;">This is an automated message from Tunisie Telecom. Please do not reply.</p>
            <p style="margin:0;font-size:12px;color:#6b7280;">If you have questions, contact support.</p>
          </div>
        </div>
      </div>
    `
  };

  transporter.sendMail(mailOptions, function(error, info){
    if (error) {
      console.log('❌ Email error:', error);
    } else {
      console.log('✅ Email sent:', info.response);
    }
  });
}