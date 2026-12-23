import { request } from "http";
import { NextRequest } from "next/server";
import\ * as jose from "jose"


class User




export async function isAuthenticated(request : NextRequest):Promise<boolean>{

    const authtoken = request.cookies.get("authtoken")
    if(authtoken){

        try{
            await  jose.jwtVerify(
                authtoken?.value || "",
                new TextEncoder().encode(process.env.JOSE_JWT_SECRET)
            )
            return true


        }catch (error) {
            console.log(error)
            return false
        }

    }else{
        return false
    }

}


export async function getUserInformation(request : NextRequest){

    if (await isAuthenticated(request)){

    }else{




    }

}


export  function isHavePermission(){}

export function isAdminUser(){}

export function isStaffUser(){}

export function isCustomerUser(){}

