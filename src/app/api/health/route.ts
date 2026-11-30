export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import connectDB from "@/backend/db/mongoose";

export async function GET() {
  const hasMongoUri = Boolean(process.env.MONGODB_URI);
  const hasJwtSecret = Boolean(process.env.JWT_SECRET);

  if (!hasMongoUri || !hasJwtSecret) {
    return NextResponse.json(
      {
        status: "degraded",
        db: hasMongoUri ? "untested" : "missing_env",
        authConfigured: hasJwtSecret,
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }

  try {
    const conn = await connectDB();
    await conn.connection.db?.admin().ping();
    return NextResponse.json(
      {
        status: "ok",
        db: "connected",
        authConfigured: true,
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Health Check]", error);
    return NextResponse.json(
      {
        status: "error",
        db: "disconnected",
        authConfigured: true,
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
