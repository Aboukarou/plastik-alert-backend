import prisma from "../prisma.js"

/*
================================
CREATE REPORT
POST /reports
================================
*/

export async function createReport(req, res) {

  try {

    const {
      photoUrl,
      description,
      type,
      latitude,
      longitude,
      district
    } = req.body

    if (!photoUrl || !type || latitude === undefined || longitude === undefined) {
      return res.status(400).json({
        success:false,
        message:"Champs obligatoires manquants"
      })
    }

    const lat = Number(latitude)
    const lng = Number(longitude)

    if (isNaN(lat) || isNaN(lng)) {
      return res.status(400).json({
        success:false,
        message:"Coordonnées GPS invalides"
      })
    }

    const report = await prisma.report.create({

      data:{
        photoUrl,
        description,
        type,
        latitude:lat,
        longitude:lng,
        district,
        userId:req.user.userId
      }

    })

    return res.status(201).json({
      success:true,
      report
    })

  } catch (error) {

    console.error("CREATE REPORT ERROR:",error)

    return res.status(500).json({
      success:false,
      message:"Erreur création signalement"
    })

  }

}

/*
================================
GET ALL REPORTS
GET /reports
================================
*/

export async function getReports(req,res){

  try{

    const reports = await prisma.report.findMany({

      orderBy:{
        createdAt:"desc"
      },

      include:{
        user:{
          select:{
            id:true,
            name:true
          }
        }
      }

    })

    return res.json({
      success:true,
      reports
    })

  }catch(error){

    console.error("GET REPORTS ERROR:",error)

    return res.status(500).json({
      success:false,
      message:"Erreur récupération signalements"
    })

  }

}

/*
================================
GET REPORTS FOR MAP
GET /reports/map
================================
*/

export async function getReportsMap(req,res){

  try{

    const reports = await prisma.report.findMany({

      select:{
        id:true,
        latitude:true,
        longitude:true,
        type:true,
        description:true,
        district:true,
        createdAt:true
      }

    })

    return res.json({
      success:true,
      reports
    })

  }catch(error){

    console.error("MAP ERROR:",error)

    return res.status(500).json({
      success:false,
      message:"Erreur récupération carte"
    })

  }

}

/*
================================
GET MY REPORTS
GET /reports/my
================================
*/

export async function getMyReports(req,res){

  try{

    const reports = await prisma.report.findMany({

      where:{
        userId:req.user.userId
      },

      orderBy:{
        createdAt:"desc"
      }

    })

    return res.json({
      success:true,
      reports
    })

  }catch(error){

    console.log("MY REPORTS ERROR",error)

    return res.status(500).json({
      success:false,
      message:"Erreur récupération signalements"
    })

  }

}

/*
================================
STATISTIQUES PAR QUARTIER
GET /reports/stats/districts
================================
*/

export async function getDistrictStats(req,res){

  try{

    const stats = await prisma.report.groupBy({

      by:["district"],

      _count:{
        id:true
      },

      orderBy:{
        _count:{
          id:"desc"
        }
      }

    })

    return res.json({
      success:true,
      stats
    })

  }catch(error){

    console.error("DISTRICT STATS ERROR:",error)

    return res.status(500).json({
      success:false,
      message:"Erreur statistiques quartiers"
    })

  }

}

/*
================================
ZONES CRITIQUES AUTOMATIQUES
GET /reports/zones/critical
================================
*/

export async function getCriticalZones(req,res){

  try{

    const grouped = await prisma.report.groupBy({

      by:["district"],

      _count:{
        id:true
      },

      orderBy:{
        _count:{
          id:"desc"
        }
      }

    })

    const zones = grouped
      .filter((z)=>z.district && z._count.id >= 3)
      .map((z)=>({

        district:z.district,
        reports:z._count.id,

        level:
          z._count.id >= 8
          ? "HIGH"
          : z._count.id >= 5
          ? "MEDIUM"
          : "LOW"

      }))

    return res.json({
      success:true,
      zones
    })

  }catch(error){

    console.error("CRITICAL ZONES ERROR:",error)

    return res.status(500).json({
      success:false,
      message:"Erreur zones critiques"
    })

  }

}