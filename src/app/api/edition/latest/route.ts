import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

export async function GET() {
  const { data: edition, error } = await supabase
    .from("editions")
    .select("*, articles(*)")
    .order("published_at", { ascending: false })
    .limit(1)
    .single();

  if (error || !edition) {
    return NextResponse.json({ error: "No edition found" }, { status: 404 });
  }

  // Build a flat articles array (each article carries its category)
  const articles = edition.articles.map((a: any) => ({
    id: a.id,
    category: a.category,
    headline: a.headline,
    summary: a.summary,
  }));

  return NextResponse.json({
    edition: {
      edition_id: edition.id,
      published_at: edition.published_at,
      region: edition.region,
      weather_snapshot: edition.weather_snapshot,
      market_snapshot: edition.market_snapshot,
    },
    articles,
  });
}