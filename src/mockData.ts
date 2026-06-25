// Helper to generate a unique headline per category
const headlines: Record<string, string[]> = {
  "Front Page": [
    "Monsoon Fury: Delhi Records Highest Rainfall in a Decade",
    "Historic Trade Deal Signed with European Union",
    "Supreme Court Ruling Redefines Digital Privacy",
    "Chandrayaan-3’s Rover Discovers Water Ice on Lunar Surface",
  ],
  "Delhi": [
    "Metro Phase 4 Expansion Faces Another Delay",
    "MCD Launches Cleanliness Drive Across the Capital",
    "Air Quality Panel Warns of Early Winter Smog",
    "Heritage Corridor Project Gets Green Light",
  ],
  "National": [
    "Parliament Passes New Education Policy Bill",
    "Agri Reforms: Farmers’ Unions Call Off Protests",
    "Tourism Boom: Kashmir Sees Record Footfall",
    "Indian Railways to Introduce Hydrogen Trains",
  ],
  "World": [
    "United Nations Adopts Global AI Ethics Framework",
    "Earthquake in Pacific Triggers Tsunami Alert",
    "G20 Summit Concludes with Climate Action Accord",
    "NASA’s Artemis Mission Returns Samples from Mars",
  ],
  "Sports": [
    "Virat Kohli Announces Retirement from International Cricket",
    "Neeraj Chopra Clinches Gold at World Championships",
    "Chess Prodigy Gukesh Becomes World No. 1",
    "ISL 2026: Mumbai City FC Crowned Champions",
  ],
  "Business": [
    "Rupee Hits Six‑Month High Against Dollar",
    "Start‑up Ecosystem: Funding Winter Shows Signs of Thaw",
    "GST Council Reduces Rates on Essential Goods",
    "Adani Group Acquires Major Port in Africa",
  ],
};

export const MOCK_EDITION = {
  edition_id: "uuid-001",
  published_at: "2026-06-25T08:00:00Z",
  region: "Delhi NCR",
  weather_snapshot: { temp: "38°C", condition: "Dust Haze" },
  market_snapshot: { nifty50: "+1.2%", btc: "-0.5%" },
  sections: [
    {
      name: "Front Page",
      articles: Array.from({ length: 5 }).map((_, i) => ({
        id: `fp-${i}`,
        headline: headlines["Front Page"][i % 4] || "Breaking News",
        summary:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus auctor nunc at lectus fermentum, non convallis odio tincidunt. Sed vehicula magna a risus elementum, sit amet malesuada ipsum gravida. Curabitur nec arcu non ipsum volutpat tincidunt.",
        image_url: i === 0 ? "/images/lead.jpg" : undefined, // placeholder for later
      })),
    },
    {
      name: "Delhi",
      articles: Array.from({ length: 8 }).map((_, i) => ({
        id: `del-${i}`,
        headline: headlines["Delhi"][i % 4] || "Local Update",
        summary:
          "Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit.",
      })),
    },
    {
      name: "National",
      articles: Array.from({ length: 6 }).map((_, i) => ({
        id: `nat-${i}`,
        headline: headlines["National"][i % 4] || "National News",
        summary:
          "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Proin lacinia eros ut gravida. Nulla facilisi. Mauris sit amet est velit. Sed non neque elit.",
      })),
    },
    {
      name: "World",
      articles: Array.from({ length: 6 }).map((_, i) => ({
        id: `wrld-${i}`,
        headline: headlines["World"][i % 4] || "Global News",
        summary:
          "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.",
      })),
    },
    {
      name: "Sports",
      articles: Array.from({ length: 7 }).map((_, i) => ({
        id: `sprt-${i}`,
        headline: headlines["Sports"][i % 4] || "Sports Update",
        summary:
          "Suspendisse auctor leo quis arcu suscipit, at rhoncus ligula eleifend. Integer vitae sem non nulla dictum auctor. Quisque id mi velit. Cras convallis tellus vitae tortor ultricies.",
      })),
    },
    {
      name: "Business",
      articles: Array.from({ length: 5 }).map((_, i) => ({
        id: `biz-${i}`,
        headline: headlines["Business"][i % 4] || "Business News",
        summary:
          "Fusce feugiat malesuada odio. Morbi nunc odio, gravida at, cursus nec, luctus a, lorem. Maecenas tristique orci ac sem. Duis ultricies pharetra magna. Donec accumsan malesuada orci.",
      })),
    },
  ],
};