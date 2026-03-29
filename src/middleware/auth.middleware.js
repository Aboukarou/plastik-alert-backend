import jwt from "jsonwebtoken"

export function authMiddleware(req,res,next){

  try{

    const authHeader = req.headers.authorization

    if(!authHeader){

      return res.status(401).json({
        error:"Token manquant"
      })

    }

    /*
    ================================
    FORMAT ATTENDU
    Authorization: Bearer TOKEN
    ================================
    */

    const parts = authHeader.split(" ")

    if(parts.length !== 2){

      return res.status(401).json({
        error:"Token mal formé"
      })

    }

    const scheme = parts[0]
    const token = parts[1]

    if(!/^Bearer$/i.test(scheme)){

      return res.status(401).json({
        error:"Token mal formaté"
      })

    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    /*
    ================================
    AJOUT UTILISATEUR DANS REQUEST
    ================================
    */

    req.user = decoded

    next()

  }catch(error){

    console.log("AUTH ERROR:",error)

    return res.status(401).json({
      error:"Token invalide"
    })

  }

}