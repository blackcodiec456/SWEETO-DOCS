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

    const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GEMINI_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: `User Details:\n${prompt}` }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to call Groq API');
    }

    const generatedText = data.choices[0].message.content;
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
