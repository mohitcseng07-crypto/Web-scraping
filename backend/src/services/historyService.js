import { AsinHistory } from "../db/models.js";

export async function saveHistory(payload) {
  return AsinHistory.create({
    asin: payload.asin,
    original_title: payload.original_title,
    optimized_title: payload.optimized_title,
    original_bullets: JSON.stringify(payload.original_bullets || []),
    optimized_bullets: JSON.stringify(payload.optimized_bullets || []),
    original_desc: payload.original_desc,
    optimized_desc: payload.optimized_desc,
    keywords: JSON.stringify(payload.keywords || [])
  });
}

export async function getHistoryByASIN(asin) {
  return AsinHistory.findAll({
    where: { asin },
    order: [["created_at", "DESC"]]
  });
}
