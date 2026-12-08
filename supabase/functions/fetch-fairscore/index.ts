import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Hardcoded API key for production
const FAIRSCALE_API_KEY = "OOZuiTp9bGnSilL3HEEssU022GYJSBiF";

interface FairScoreResponse {
  address: string;
  score: number;
  tier: 'high' | 'medium' | 'low';
  lastUpdated: string;
}

const getTier = (score: number): 'high' | 'medium' | 'low' => {
  if (score >= 80) return 'high';
  if (score >= 41) return 'medium';
  return 'low';
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const walletAddress = url.searchParams.get("address");

    if (!walletAddress) {
      return new Response(
        JSON.stringify({ error: "Missing wallet address parameter" }),
        { 
          status: 400, 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }

    console.log(`Fetching FairScale score for wallet: ${walletAddress}`);

    // Call the real FairScale API
    const response = await fetch(
      `https://api.fairscale.xyz/v1/score/${walletAddress}`,
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${FAIRSCALE_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(`FairScale API response status: ${response.status}`);

    // Handle 404 - user not found, return score 0
    if (response.status === 404) {
      console.log("User not found in FairScale, returning score 0");
      const zeroResponse: FairScoreResponse = {
        address: walletAddress,
        score: 0,
        tier: 'low',
        lastUpdated: new Date().toISOString(),
      };
      return new Response(
        JSON.stringify(zeroResponse),
        { 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }

    // Handle other errors
    if (!response.ok) {
      console.error(`FairScale API error: ${response.status}`);
      const errorText = await response.text();
      console.error(`Error body: ${errorText}`);
      return new Response(
        JSON.stringify({ error: `FairScale API returned ${response.status}`, details: errorText }),
        { 
          status: response.status, 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }

    // Success - parse and return the real score
    const data = await response.json();
    console.log("FairScale API response:", JSON.stringify(data));

    // Normalize the response format
    const score = typeof data.score === 'number' ? data.score : 0;
    const normalizedResponse: FairScoreResponse = {
      address: walletAddress,
      score: score,
      tier: getTier(score),
      lastUpdated: data.lastUpdated || new Date().toISOString(),
    };

    return new Response(
      JSON.stringify(normalizedResponse),
      { 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );

  } catch (error: unknown) {
    console.error("Edge function error:", error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return new Response(
      JSON.stringify({ error: "Internal server error", message: errorMessage }),
      { 
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
