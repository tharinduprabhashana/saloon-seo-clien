import { NextApiRequest, NextRequest, NextResponse } from "next/server";
import userAuthenticationRequestSchema from "@/dto/userAuthenticationRequest";
import { email } from "zod";
import prisma from "@/lib/prisma";
import { States } from "@/app/generated/prisma/enums";
import { compare } from "bcryptjs";
import * as jose from "jose"

export async function POST(request: NextRequest) {

    
try{
    const body = await request.json()

    const parsedBody = userAuthenticationRequestSchema.safeParse(body)

    if(!parsedBody.success){

        return NextResponse.json(
            {
                message : parsedBody.error.issues[0].message,
            },
            {
                status : 400
            }
        );
    }

    const user = await prisma.user.findFirst(
        {
            where :{
                email : body.email
            }
        }
    )

    if(user == null){
        return NextResponse.json(
            {
                message : "User not found"
            },
            {
                status : 404
            }
        );
    }

    if(user.states != States.Active){
        return NextResponse.json(
            {
                message : " Your Acount is Locked or deleted. please contact support team"
            },
            {
                status : 403
            }
        )
    }

    const isPasswordValid = await compare(body.Password,user.Password)

    if(!isPasswordValid){
        return NextResponse.json(
            {
                message : "Invalid Password"
            },
            {
                status : 401
            }
        )
    }
    // token
    const userInformation = {
        id : user.id,
        email : user.email,
        firstName : user.firstName,
        lastName : user.lastName,
        role : user.role,
        image : user.image,
        permission : user.permision 
    }

    const signature = process.env.JOSE_JWT_SECRET   //token signature
    const signatureEncoded = new TextEncoder().encode(signature)
    const token = await new jose.SignJWT(userInformation).setProtectedHeader({alg : "HS256"}).setExpirationTime("48h").sign(signatureEncoded)




    const response = NextResponse.json(
        {
            message : "You log in successfully",
            
        },
        {
            status : 200
        }
    )
    response.cookies.set(
        {
            name : "authtoken",
            value : token,
            httpOnly :true,
            secure : false,
            sameSite : "lax",
            maxAge : 60 * 60 *24  * 2, // 2 day
        }
    )

    return response 

} catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json(
        {
            message: "Error logging in"
        },
        {
            status: 500
        }
    );
}

}

