import userRegistrationRequestSchema from "@/dto/userRegistrationRequest"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { Console } from "console"
import { NextRequest, NextResponse } from "next/server"




export async function POST(req : NextRequest) {
   

    try{

   const body = await req.json()

    //safe validate and print error
    const validatedBody = userRegistrationRequestSchema.safeParse(body)
    
    console.log(validatedBody)

    if(!validatedBody.success){
        return NextResponse.json(
            {
                message : validatedBody.error.issues[0].message
            },
            {
                status : 400
            }
        )
    }

    


   const existingUser = await prisma.user.findFirst(
    {
        where : {
            email : body.email
        }
    }
)
if(existingUser != null){
    return NextResponse.json(
        {
             massage : "user already"
        },
        {
            status : 400
        }
    )
}

const PasswordHash = await bcrypt.hash(body.Password,12)

   await prisma.user.create(
      { 
        data : {
         firstName : body.firstName,
         lastName : body.lastName,
         email : body.email,
         Password : PasswordHash
      }
    }

   )

   return NextResponse.json(
      {
         message : " user acount created successfully"
      }
   )

}catch (error) {
    console.log(error)

    return NextResponse.json(
        {
            message : " Error Create user "
        },
        {
            status : 500
        }

    )
}
}