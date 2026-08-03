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
    const { prompt, docType } = await req.json()
    
    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')
    if (!GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set')
    }

    let schemaInstruction = "";
    
    switch (docType) {
      case 'cv':
        schemaInstruction = `{
          "firstName": "string", "lastName": "string", "role": "string", "summary": "string",
          "email": "string", "phone": "string", "address": "string",
          "experience": [{"id": "string", "title": "string", "company": "string", "startDate": "string", "endDate": "string", "description": "string"}],
          "education": [{"id": "string", "degree": "string", "school": "string", "year": "string"}],
          "skills": "string"
        }`;
        break;
      case 'lettre':
        schemaInstruction = `{
          "senderName": "string", "senderAddress": "string", "senderPhone": "string", "senderEmail": "string",
          "recipientName": "string", "recipientAddress": "string",
          "date": "string", "subject": "string",
          "content": "string (the main body paragraphs of the letter, use \\n for newlines)"
        }`;
        break;
      case 'facture':
        schemaInstruction = `{
          "senderName": "string", "senderAddress": "string", "senderPhone": "string", "senderEmail": "string",
          "recipientName": "string", "recipientAddress": "string",
          "date": "string", "invoiceNumber": "string",
          "items": [{"description": "string", "quantity": number, "price": number}]
        }`;
        break;
      case 'attestation':
        schemaInstruction = `{
          "companyName": "string", "companyAddress": "string",
          "employeeName": "string", "employeeRole": "string", "startDate": "string", "endDate": "string",
          "city": "string", "date": "string"
        }`;
        break;
      case 'resiliation':
        schemaInstruction = `{
          "senderName": "string", "senderAddress": "string",
          "recipientName": "string", "recipientAddress": "string",
          "contractNumber": "string", "serviceType": "string",
          "date": "string", "city": "string"
        }`;
        break;
      case 'quittance':
        schemaInstruction = `{
          "bailleurName": "string", "bailleurAddress": "string",
          "locataireName": "string", "locataireAddress": "string",
          "amount": "string", "amountText": "string",
          "month": "string", "year": "string", "city": "string", "date": "string"
        }`;
        break;
      case 'paie':
        schemaInstruction = `{
          "companyName": "string", "companyAddress": "string",
          "employeeName": "string", "employeeRole": "string",
          "month": "string", "year": "string",
          "baseSalary": "string", "bonus": "string", "deductions": "string"
        }`;
        break;
      case 'bail':
        schemaInstruction = `{
          "bailleurName": "string", "locataireName": "string",
          "propertyAddress": "string", "propertyType": "string",
          "rentAmount": "string", "depositAmount": "string",
          "startDate": "string", "duration": "string", "city": "string"
        }`;
        break;
      case 'travail':
        schemaInstruction = `{
          "employerName": "string", "employeeName": "string",
          "contractType": "string (CDD or CDI)",
          "role": "string", "salary": "string",
          "startDate": "string", "endDate": "string (if CDD)",
          "city": "string"
        }`;
        break;
      case 'statuts':
        schemaInstruction = `{
          "companyName": "string", "legalForm": "string",
          "capital": "string", "parts": "string",
          "founderName": "string", "headquarters": "string",
          "activity": "string", "city": "string"
        }`;
        break;
      default:
        schemaInstruction = `{ "content": "string" }`;
    }

    const systemInstruction = `
      You are an expert legal and professional document generator. The user wants to generate a document of type: ${docType}.
      Extract the relevant information from the user's prompt and generate the content.
      You MUST return ONLY a valid JSON object matching this exact structure:
      ${schemaInstruction}
      Do not wrap in markdown tags like \`\`\`json.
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
            parts: [{ text: `${systemInstruction}\n\nUser Prompt:\n${prompt}` }]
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
    const docData = JSON.parse(generatedText);

    return new Response(
      JSON.stringify(docData),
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
