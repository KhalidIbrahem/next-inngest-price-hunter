export async function searchGoogle(query: string) {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) throw new Error("Missing SERPER_API_KEY");

  const response = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      q: query,
      num: 5, // Get top 5 results
    }),
  });

  const data = await response.json();

  // Return just the organic results
  return data.organic.map((result: any) => ({
    title: result.title,
    link: result.link,
    snippet: result.snippet,
    source: result.source || "Web",
  }));
}
