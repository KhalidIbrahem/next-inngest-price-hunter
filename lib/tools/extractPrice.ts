
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import * as cheerio from "cheerio";

// Schema for the price data
const priceSchema = z.object({
  price: z.number().describe("The price of the product in USD"),
  currency: z.string().default("USD"),
  inStock: z.boolean().describe("Is the item currently in stock?"),
});

export async function extractPriceFromUrl(url: string, productName: string) {
  try {
    // 1. Fetch the HTML
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    const html = await response.text();

    // 2. Clean it up (reduce token usage)
    const $ = cheerio.load(html);
    $("script, style, svg, footer, nav").remove();
    const cleanText = $("body").text().replace(/\s+/g, " ").substring(0, 15000); 

    // 3. Use AI to find the price in the mess
    const { object } = await generateObject({
      model: openai("gpt-4o"),
      schema: priceSchema,
      prompt: `
        I am looking for the price of "${productName}" on this website.
        Here is the text content of the page:
        ${cleanText}
        
        Extract the current price. If you cannot find it, set price to 0 and inStock to false.
      `,
    });

    return { ...object, url };
  } catch (error) {
    console.error(`Failed to scrape ${url}:`, error);
    return { price: 0, currency: "USD", inStock: false, url };
  }
}