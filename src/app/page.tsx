"use client";

import React, { useEffect, useState, useCallback } from "react";

export default function NewspaperPage() {
  const [edition, setEdition] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userPrefs, setUserPrefs] = useState<Record<string, number>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastEditionId, setLastEditionId] = useState<string | null>(null);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedPrefs = localStorage.getItem("prophet_prefs");
    if (savedPrefs) {
      setUserPrefs(JSON.parse(savedPrefs));
    }
  }, []);

  // Fetch edition, then poll every 2 minutes for updates
  useEffect(() => {
    let interval: NodeJS.Timeout;

    async function fetchEdition() {
      try {
        const res = await fetch("/api/edition/latest");
        if (!res.ok) return;

        const data = await res.json();
        if (data.error) return;

        // Only update if it’s a genuinely new edition
        if (data.edition.edition_id !== lastEditionId) {
          setLastEditionId(data.edition.edition_id);
          setEdition(data.edition);

          // Apply the double‑tap personalization sort
          const sortedArticles = [...data.articles].sort((a, b) => {
            const scoreA = userPrefs[a.category] || 0;
            const scoreB = userPrefs[b.category] || 0;
            return scoreB - scoreA;
          });
          setArticles(sortedArticles);
          setLoading(false);
        }
      } catch {
        // silent fail – will retry next poll
      }
    }

    fetchEdition(); // initial fetch
    interval = setInterval(fetchEdition, 120000); // poll every 2 minutes
    return () => clearInterval(interval);
  }, [lastEditionId, userPrefs]);

  const handleDoubleTap = useCallback((category: string) => {
    setUserPrefs((prev) => {
      const newPrefs = { ...prev, [category]: (prev[category] || 0) + 1 };
      localStorage.setItem("prophet_prefs", JSON.stringify(newPrefs));
      return newPrefs;
    });
    setToastMessage(`Algorithm updated: Prioritizing '${category}'`);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F1EA] flex items-center justify-center text-[#111] font-serif">
        <p className="animate-pulse tracking-widest uppercase font-black text-2xl">Going to Press...</p>
      </div>
    );
  }

  if (errorMessage || !edition || articles.length === 0) {
    return (
      <div className="min-h-screen bg-[#F4F1EA] flex flex-col items-center justify-center font-serif text-[#111] p-8">
        <h1 className="text-6xl font-black mb-4">Press Error</h1>
        <p className="text-xl">{errorMessage || "No articles found in the database."}</p>
      </div>
    );
  }

  const publishedDate = new Date(edition.published_at);
  const formattedDate = `${publishedDate.toLocaleString("default", { month: "long" })} ${publishedDate.getDate()}, ${publishedDate.getFullYear()}`;

  // Newspaper Hierarchy Logic
  const leadArticle = articles[0] || null;
  const sidebarArticles = articles.slice(1, 5);
  const bottomArticles = articles.slice(5);

  return (
    <div className="min-h-screen bg-[#e8e6df] py-0 md:py-8 selection:bg-black selection:text-[#F4F1EA]">
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#F4F1EA] text-black border-2 border-black px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-sans text-xs tracking-widest z-50 uppercase font-black transition-all duration-300">
          {toastMessage}
        </div>
      )}

      {/* The Physical Paper Canvas */}
      <main className="max-w-[1200px] mx-auto bg-[#F4F1EA] text-[#111] shadow-2xl p-4 md:p-8 border border-black/10">
        
        {/* MASTHEAD */}
        <header className="mb-6 flex flex-col items-center">
          <div className="w-full flex justify-between items-end text-[10px] md:text-xs font-sans font-bold uppercase tracking-widest border-b-2 border-black pb-1 mb-4">
            <span>{edition.region}</span>
            <span className="hidden md:inline">The Trusted Voice Since 2026</span>
            <span className="text-right">
              Weather: {edition.weather_snapshot?.temp || "N/A"} | Markets: {edition.market_snapshot?.nifty50 || "N/A"}
            </span>
          </div>
          
          <div className="w-full text-center px-4">
            <h1 className="text-7xl md:text-[130px] font-black tracking-tighter leading-none scale-y-110 mb-4 md:mb-6" style={{ fontFamily: "var(--font-unifraktur), serif" }}>
              The Daily Prophet
            </h1>
          </div>
          
          <div className="w-full flex justify-between items-center text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.1em] border-y-[6px] border-double border-black py-2 mb-2">
            <span className="w-1/3 text-left">Vol. 1 — No. 1</span>
            <span className="w-1/3 text-center">{formattedDate}</span>
            <span className="w-1/3 text-right text-red-600 animate-pulse">● LIVE</span>
          </div>
        </header>

        {/* TOP FOLD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b-[3px] border-black mb-6">
          
          {/* LEAD STORY AREA (Spans 8 columns) */}
          {leadArticle && (
            <article 
              className="lg:col-span-8 lg:border-r-[1.5px] border-black pr-0 lg:pr-6 pb-6 cursor-pointer group"
              onDoubleClick={() => handleDoubleTap(leadArticle.category)}
              title="Double tap to curate"
            >
              <div className="flex items-center justify-center gap-2 mb-3 border-b border-black/20 pb-2">
                <span className="text-[11px] uppercase tracking-[0.2em] font-sans font-black">
                  {leadArticle.category}
                </span>
              </div>
              <h2 className="text-5xl md:text-[4.5rem] text-center font-black mb-6 leading-[0.9] tracking-tighter" style={{ fontFamily: "var(--font-playfair), serif" }}>
                {leadArticle.headline}
              </h2>
              {/* Lead image (if any) */}
              {leadArticle.image_url && (
                <img
                  src={leadArticle.image_url}
                  alt=""
                  className="w-full h-auto max-h-[400px] object-cover mb-6 grayscale border border-[#2C2A25]/20"
                  loading="lazy"
                />
              )}
              <div className="text-[15px] text-justify leading-snug font-serif columns-1 md:columns-2 gap-6" style={{ columnRule: '1px solid #111' }}>
                <p>
                  <span className="text-7xl float-left mr-3 mt-1 leading-[0.7] font-black" style={{ fontFamily: "var(--font-unifraktur), serif" }}>
                    {leadArticle.summary.charAt(0)}
                  </span>
                  {leadArticle.summary.substring(1)}
                </p>
                {leadArticle.summary.length < 300 && (
                  <p className="mt-2 text-black/80">
                    Additional reporting confirms that the situation continues to develop. Analysts are monitoring the metrics closely. This segment will be updated in the evening edition.
                  </p>
                )}
              </div>
            </article>
          )}

          {/* RIGHT SIDEBAR (Spans 4 columns) */}
          <aside className="lg:col-span-4 pl-0 lg:pl-6 flex flex-col pb-6">
            <div className="bg-black text-[#F4F1EA] text-center py-1 mb-4 mt-6 lg:mt-0">
              <h3 className="font-sans font-black uppercase tracking-widest text-sm">In Other News</h3>
            </div>
            
            <div className="flex flex-col h-full justify-between gap-4">
              {sidebarArticles.map((article, idx) => (
                <article 
                  key={article.id} 
                  className={`cursor-pointer group ${idx !== sidebarArticles.length - 1 ? 'border-b border-black/30 pb-4' : ''}`}
                  onDoubleClick={() => handleDoubleTap(article.category)}
                >
                  <p className="text-[10px] tracking-widest uppercase font-black font-sans text-black/60 mb-1">
                    {article.category}
                  </p>
                  <h4 className="text-2xl font-bold mb-2 leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-playfair), serif" }}>
                    {article.headline}
                  </h4>
                  {/* Sidebar image – small, to the right or below */}
                  {article.image_url && (
                    <img
                      src={article.image_url}
                      alt=""
                      className="w-full h-auto max-h-[150px] object-cover mb-2 grayscale border border-[#2C2A25]/20"
                      loading="lazy"
                    />
                  )}
                  <p className="text-[13px] text-justify leading-tight font-serif text-black/90 line-clamp-4">
                    {article.summary}
                  </p>
                </article>
              ))}
            </div>
          </aside>
        </div>

        {/* BOTTOM FOLD - DENSE COLUMN LAYOUT */}
        <div 
          className="columns-1 md:columns-2 lg:columns-4 gap-6 w-full pb-8" 
          style={{ columnRule: '1.5px solid #111' }}
        >
          {bottomArticles.map((article) => (
            <article 
              key={article.id} 
              className="cursor-pointer break-inside-avoid mb-8"
              onDoubleClick={() => handleDoubleTap(article.category)}
            >
              <div className="border-t-[3px] border-black pt-1 mb-2">
                <p className="text-[9px] tracking-widest uppercase font-black font-sans text-black/60">
                  {article.category}
                </p>
              </div>
              <h4 className="text-xl font-bold mb-2 leading-[1.1] tracking-tight" style={{ fontFamily: "var(--font-playfair), serif" }}>
                {article.headline}
              </h4>
              {/* Bottom story image */}
              {article.image_url && (
                <img
                  src={article.image_url}
                  alt=""
                  className="w-full h-auto max-h-[180px] object-cover mb-2 grayscale border border-[#2C2A25]/20"
                  loading="lazy"
                />
              )}
              <p className="text-[13px] text-justify leading-snug font-serif text-black/90">
                {article.summary}
              </p>
            </article>
          ))}
        </div>

        <footer className="mt-12 border-t-2 border-[#2C2A25] pt-4 text-center text-xs font-sans text-[#2C2A25]/50">
          Automatically updates every hour · Powered by The Daily Prophet
        </footer>
      </main>
    </div>
  );
}