import User from "../../Models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import validator from 'validator'
import Ticket from "../../Models/Ticket.js"



export const singUp = async(req,res)=>{
    
    const {email,fullName,password,phone}=req.body
    try {

        if( !email || !fullName || !phone || !password ){
            return res.status(400).json({Message:"All files are required"})
        }
        const exist2= await User.findOne({phone})
        if (exist2) {
            return res.status(400).json({ message: "Cette Number est déjà utilisée" });
        }
        const exist= await User.findOne({email})
        if (exist) {
            return res.status(400).json({ message: "Cette adresse e-mail est déjà utilisée" });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Wrong E-mail" });
        }
          
        if (!validator.isLength(password, { min: 5 })) {
            return res.status(400).json({ message: "Wrong Password (min 5 characters)" });
        }
        const HashedPassword= await bcrypt.hash(password,10)
        const newuser= new User({email,password:HashedPassword,phone,fullName})
        await newuser.save()
        return res.status(201).json({
            id: newuser._id,
            email: newuser.email,
            phone: newuser.phone,
            role: newuser.role, // ✅ Fix here
            token: GenerateToken(newuser._id),
        });
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal Server Error" });
      }


}


export const singIn = async (req, res) => {
    const {email , password} = req.body
    try {
      if (!validator.isEmail(email)) {
        return res.status(400).json({ message: "Wrong E-mail" });
      }
      
      if (!validator.isLength(password, { min: 5 })) {
        return res.status(400).json({ message: "Wrong Password (min 5 characters)" });
      }
        const user = await User.findOne({ email })
        if (!user) {
          return res.status(400).json({ message: "Invalid email or password" });
          
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }


        if (isMatch && user) {
            return res.status(200).json({
              id : user._id,
              email :user.email,
              fullName : user.fullName,
              phone: user.phone,
              token : GenerateToken(user._id),
              role : user.role,
          })
        }
    } catch (error) {
      console.log(error)
       return res.status(500).json({ message: "Internal Server Error" });

    }
};

export const NewReclamation = async (req, res) => {
  try {
    const { type, category, email, fullName, userId, phone, description, priority } = req.body;
    const uploadedFiles = req.files; // Get uploaded files from multer
    
    if (!type || !category || !description || !email || !fullName || !userId || !phone) {
      return res.status(400).json({ message: "Tous les champs obligatoires doivent être remplis" });
    }

    // Process uploaded files and get their paths
    const attachmentPaths = uploadedFiles ? uploadedFiles.map(file => `/uploads/${file.filename}`) : [];

    const newTicket = new Ticket({
      type,
      category,
      email,
      fullName,
      userId,
      phone,
      description,
      priority: priority || "medium",
      attachment: attachmentPaths, // Store file paths instead of raw data
      user: userId, // Use userId from request body instead of req.user._id
    });

    await newTicket.save();

    return res.status(201).json({
      message: "Réclamation créée avec succès",
      Ticket: newTicket,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

export const MyReclamation = async (req,res)=>{
    const { id } = req.params
    try {
        const Reclamation = await Ticket.find({userId : id})
        return res.status(200).json(Reclamation)
    } catch (error) {
        return res.status(500).json({message : 'Cannot get fields'})

    }
}

export const Subscribe = async(req,res)=>{
    const {email}=req.body
    console.log(email);
    
    try {
        if( !email ){
            return res.status(400).json({Message:"Email files are required"})
        }
        const exist= await Abonne.findOne({email})
        if (exist) {
            return res.status(400).json({ message: "Cette adresse e-mail est déjà utilisée" });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Wrong E-mail" });
        }
          
        const newSubscribe= new Abonne({email})
        await newSubscribe.save()
       return res.status(201).json({Message:"Successfuly Subscribe"})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal Server Error" });
      }


}

const GenerateToken =(id)=>{
    return jwt.sign({id},process.env.JWT_secret,{expiresIn:"15d"})
}