import prisma from "../prisma.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/jwt.js"

/*
================================
REGISTER
================================
*/

export async function register(req,res){

  try{

    const { email,password,name } = req.body

    if(!email || !password){

      return res.status(400).json({
        error:"Email et mot de passe requis"
      })

    }

    const existing = await prisma.user.findUnique({
      where:{ email }
    })

    if(existing){

      return res.status(400).json({
        error:"Utilisateur déjà existant"
      })

    }

    const hash = await bcrypt.hash(password,10)

    const user = await prisma.user.create({

      data:{
        email,
        password:hash,
        name: name || "Utilisateur"
      }

    })

    const token = generateToken(user)

    res.json({

      user:{
        id:user.id,
        email:user.email,
        name:user.name
      },

      token

    })

  }catch(error){

    console.log("REGISTER ERROR",error)

    res.status(500).json({
      error:"Erreur inscription",
      details:error.message
    })

  }

}

/*
================================
LOGIN
================================
*/

export async function login(req,res){

  try{

    const { email,password } = req.body

    const user = await prisma.user.findUnique({
      where:{ email }
    })

    if(!user){

      return res.status(400).json({
        error:"Utilisateur introuvable"
      })

    }

    const valid = await bcrypt.compare(password,user.password)

    if(!valid){

      return res.status(400).json({
        error:"Mot de passe incorrect"
      })

    }

    const token = generateToken(user)

    res.json({

      user:{
        id:user.id,
        email:user.email,
        name:user.name
      },

      token

    })

  }catch(error){

    console.log("LOGIN ERROR",error)

    res.status(500).json({
      error:"Erreur login"
    })

  }

}

/*
================================
GET CURRENT USER
================================
*/

export async function me(req,res){

  try{

    const user = await prisma.user.findUnique({
      where:{ id:req.user.userId }
    })

    if(!user){

      return res.status(404).json({
        error:"Utilisateur introuvable"
      })

    }

    res.json({
      id:user.id,
      email:user.email,
      name:user.name
    })

  }catch(error){

    console.log("ME ERROR",error)

    res.status(500).json({
      error:"Erreur utilisateur"
    })

  }

}

/*
================================
CHANGE PASSWORD
================================
*/

export async function changePassword(req,res){

  try{

    const { oldPassword,newPassword } = req.body

    if(!oldPassword || !newPassword){

      return res.status(400).json({
        error:"Champs requis"
      })

    }

    const user = await prisma.user.findUnique({
      where:{ id:req.user.userId }
    })

    const valid = await bcrypt.compare(oldPassword,user.password)

    if(!valid){

      return res.status(400).json({
        error:"Ancien mot de passe incorrect"
      })

    }

    const hash = await bcrypt.hash(newPassword,10)

    await prisma.user.update({

      where:{ id:user.id },

      data:{
        password:hash
      }

    })

    res.json({
      message:"Mot de passe modifié"
    })

  }catch(error){

    console.log("CHANGE PASSWORD ERROR",error)

    res.status(500).json({
      error:"Erreur modification mot de passe"
    })

  }

}