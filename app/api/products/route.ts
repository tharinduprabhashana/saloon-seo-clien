
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    console.log("GET request received");

    return NextResponse.json({
        message: "Products API is working!",
        success: true
    });
}
