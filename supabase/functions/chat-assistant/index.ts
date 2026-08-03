import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { messages, docType, schema, currentData } = await req.json()
    
    // We reuse the same key for Groq that was set in the environment
    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')
    if (!GEMINI_API_KEY) {
      throw new Error('API key is not set')
    }

    const systemInstruction = `
      You are an AI Document Assistant helping a user write a ${docType}.
      The user is currently editing a form. 
      Here is the schema of the form fields:
      ${JSON.stringify(schema, null, 2)}
      
      Here is the user's current data in the form:
      ${JSON.stringify(currentData, null, 2)}
      
      Your job is to answer their questions and help them write content for these specific fields.
      If the user uses the "@" symbol to mention a field (e.g., "@Experience"), you should provide text that they can directly copy and paste into that field.
      Be friendly, highly professional, and keep your responses concise and ready to use. 
      Always respond in French.
    `;

    // Construct the messages payload for Groq
    const groqMessages = [
      { role: "system", content: systemInstruction },
      ...messages.map((m: any) => ({
        role: m.role,
        content: m.content
      }))
    ];

    const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GEMINI_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: groqMessages,
        temperature: 0.7,
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to call Groq API');
    }

    const reply = data.choices[0].message.content;

    return new Response(
      JSON.stringify({ reply }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error) {
    console.error('Error in chat-assistant:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})
