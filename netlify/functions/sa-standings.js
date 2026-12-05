exports.handler = async () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "The API_KEY environment variable is not configured on Netlify." })
    };
  }

  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/SA/standings?standingType=TOTAL",
      { headers: { "X-Auth-Token": apiKey } }
    );
    const body = await response.text();

    return {
      statusCode: response.status,
      headers: { "Content-Type": response.headers.get("content-type") || "application/json" },
      body
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Could not reach the football data service." })
    };
  }
};
