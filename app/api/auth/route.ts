import { NextApiRequest, NextRequest, NextResponse } from "next/server";
import userAuthenticationRequestSchema from "@/dto/userAuthenticationRequest";
import { email } from "zod";
import prisma from "@/lib/prisma";
import { States } from "@/app/generated/prisma/enums";
import { compare } from "bcryptjs";
import * as jose from "jose"

// User Login වීම සඳහා එන POST request එක හසුරුවන function එක
export async function POST(request: NextRequest) {

    
try{
    // Client (Postman හෝ Frontend) එකෙන් එවන JSON දත්ත ලබා ගැනීම
    const body = await request.json()

    // Zod schema එක භාවිතයෙන් එවපු email සහ password නිවැරදිදැයි පරීක්ෂා කිරීම
    const parsedBody = userAuthenticationRequestSchema.safeParse(body)

    // Validation එක අසාර්ථක වුණොත්, පළවෙනි error message එක 400 status එකත් එක්ක යැවීම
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

    // එවපු email එකට අදාළ user කෙනෙක් database එකේ ඉන්නවද කියලා සෙවීම
    const user = await prisma.user.findFirst(
        {
            where :{
                email : body.email
            }
        }
    )

    // User කෙනෙක් හමු නොවුණොත් 404 (Not Found) error එකක් යැවීම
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

    // User ගේ ගිණුම Active තත්ත්වයේ නැත්නම් (Locked හෝ Deleted නම්) 403 (Forbidden) error එකක් යැවීම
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

    // User එවපු password එකයි, database එකේ තියෙන hash කරපු password එකයි සැසඳීම
    const isPasswordValid = await compare(body.Password,user.Password)

    // Password එක වැරදි නම් 401 (Unauthorized) error එකක් යැවීම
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
    
    // JWT Token එක ඇතුළට දාන්න අවශ්‍ය user ගේ තොරතුරු (Payload) සකස් කිරීම
    const userInformation = {
        id : user.id,
        email : user.email,
        firstName : user.firstName,
        lastName : user.lastName,
        role : user.role,
        image : user.image,
        permission : user.permision 
    }

    // .env ෆයිල් එකෙන් JWT Secret key එක ලබා ගැනීම
    const signature = process.env.JOSE_JWT_SECRET   //token signature
    // jose library එකට අවශ්‍ය විදිහට secret key එක Uint8Array (bytes) බවට පරිවර්තනය කිරීම
    const signatureEncoded = new TextEncoder().encode(signature)
    // User තොරතුරු, HS256 algorithm එක සහ පැය 48ක කල් ඉකුත් වීමේ කාලයක් දීලා JWT Token එක නිර්මාණය කිරීම
    const token = await new jose.SignJWT(userInformation).setProtectedHeader({alg : "HS256"}).setExpirationTime("48h").sign(signatureEncoded)



    // සාර්ථකව login වුණු බවට 200 status එක සහිත response object එකක් සෑදීම
    const response = NextResponse.json(
        {
            message : "You log in successfully",
            user : userInformation
            
        },
        {
            status : 200
        }
    )

    // සාදාගත් JWT Token එක ආරක්ෂිත HttpOnly Cookie එකක් ලෙස response එකට එකතු කිරීම
    response.cookies.set(
        {
            name : "authtoken",       // Cookie එකේ නම
            value : token,            // Cookie එකේ අගය (JWT Token එක)
            httpOnly :true,           // JavaScript වලින් cookie එකට access වීම වැළැක්වීම (XSS ආරක්ෂාව)
            secure : false,           // HTTP (localhost) වලදී වැඩ කිරීමට false (Live HTTPS වලදී true විය යුතුයි)
            sameSite : "lax",         // CSRF ප්‍රහාර වලින් ආරක්ෂා වීමට
            maxAge : 60 * 60 *24  * 2, // 2 day (Cookie එක වලංගු වන කාලය තත්පර වලින්)
        }
    )

    // Cookie එකත් එක්කම සාර්ථක response එක client වෙත යැවීම
    return response 

} catch (error) {

    console.log(error)


    // ඉහත ක්‍රියාවලියේදී නොසිතූ server දෝෂයක් ආවොත් එය terminal එකේ පෙන්වීම
    console.error("Login Error:", error);
    // 500 (Internal Server Error) ප්‍රතිචාරයක් යැවීම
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