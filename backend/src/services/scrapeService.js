import axios from "axios";
import cheerio from "cheerio";
import dotenv from "dotenv";
dotenv.config();

const UA = process.env.USER_AGENT || "Mozilla/5.0";

export async function scrapeASIN(asin) {
  const url = `https://www.amazon.com/dp/${asin}`;
  const { data } = await axios.get(url, {
    headers: { "User-Agent": UA }
  });

  const $ = cheerio.load(data);

  const title = $("#productTitle").text().trim() || $("h1").first().text().trim();
  const bullets = $("#feature-bullets li").map((_, el) => $(el).text().trim()).get();
  if (!bullets.length) {
    const b = $("#feature-bullets").text().trim();
    if (b) bullets.push(b);
  }
  const description = $("#productDescription").text().trim() || $("#bookDescription_feature_div").text().trim() || "";

  return { title, bullets, description };
}
