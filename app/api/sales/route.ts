import { NextRequest, NextResponse } from "next/server";
import { getSalesData } from "@/lib/sales-data";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year") ?? "2024";
  const year = Number(yearParam);

  if (!Number.isInteger(year)) {
    return NextResponse.json({ message: "Year must be a whole number." }, { status: 400 });
  }

  const data = getSalesData(year);
  if (!data) {
    return NextResponse.json({ message: "No demo data available for this year." }, { status: 404 });
  }

  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
