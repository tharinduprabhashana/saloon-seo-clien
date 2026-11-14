import prisma from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"




export async function POST(req : NextRequest) {
   
    const body = await req.json ()
    
    await prisma.student.create(
    {
        data : {
            name : body.name,
            age : body.age,
            city : body.city,
        }
        
    }
)

return NextResponse.json({message : "Student Created ok body.name"})

}

