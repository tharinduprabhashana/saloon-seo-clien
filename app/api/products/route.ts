
import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose"

export async function POST(req: NextRequest) {
   
    const authtoken = req.cookies.get("authtoken");

    const user = await jose.jwtVerify(
        authtoken?.value || "",
        new TextEncoder().encode(process.env.JOSE_JWT_SECRET)
    )

    console.log(user);

    // if user has ALL or Create Product Permision, Allow

    // else, return a 403

}
