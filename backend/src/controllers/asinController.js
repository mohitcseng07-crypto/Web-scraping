import { scrapeASIN } from "../services/scrapeService.js";
import { optimizeListing } from "../services/aiService.js";
import { saveHistory, getHistoryByASIN } from "../services/historyService.js";

export async function fetchASIN(req, res) {
  try {
    const { asin } = req.body;
    if (!asin) return res.status(400).json({ error: "asin required" });
    const scraped = await scrapeASIN(asin);
    return res.json({ asin, ...scraped });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "failed to fetch" });
  }
}

export async function optimizeASIN(req, res) {
  try {
    const { asin, title, bullets, description } = req.body;
    if (!asin || !title) return res.status(400).json({ error: "missing fields" });

    const optimized = await optimizeListing({ title, bullets, description });

    await saveHistory({
      asin,
      original_title: title,
      original_bullets: bullets,
      original_desc: description,
      optimized_title: optimized.title,
      optimized_bullets: optimized.bullets,
      optimized_desc: optimized.description,
      keywords: optimized.keywords
    });

    return res.json({ asin, optimized });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "optimize failed", details: err.message });
  }
}

export async function getHistory(req, res) {
  try {
    const { asin } = req.params;
    const rows = await getHistoryByASIN(asin);
    return res.json({ asin, history: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "history failed" });
  }
}
