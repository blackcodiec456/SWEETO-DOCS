import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { prompt } = await req.json()
    
    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')
    if (!GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set')
    }

    const systemInstruction = `
      You are an expert CV writer. The user will provide their details.
      Generate a professional CV based on the input.
      You MUST return ONLY a valid JSON object with the following structure. Do not wrap in markdown tags like \`\`\`json.
      {
        "firstName": "string",
        "lastName": "string",
        "role": "string (e.g. Software Engineer)",
        "summary": "string (a professional summary paragraph)",
        "email": "string",
        "phone": "string",
        "address": "string",
        "experience": [
          {
            "id": "string (unique id)",
            "title": "string",
            "company": "string",
            "startDate": "string (YYYY-MM)",
            "endDate": "string (YYYY-MM or 'Present')",
            "description": "string (bullet points separated by \\n)"
          }
        ],
        "education": [
          {
            "id": "string (unique id)",
            "degree": "string",
            "school": "string",
            "year": "string"
          }
        ],
        "skills": "string (comma separated list of skills)"
      }
    `;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemInstruction}\n\nUser Details:\n${prompt}` }]
          }
        ],
        generationConfig: {
          response_mime_type: "application/json",
          temperature: 0.7,
        }
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to call Gemini API');
    }

    const generatedText = data.candidates[0].content.parts[0].text;
    const cvData = JSON.parse(generatedText);

    return new Response(
      JSON.stringify(cvData),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})
