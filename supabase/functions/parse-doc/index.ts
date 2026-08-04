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
    const { fileData, mimeType, docType } = await req.json()
    
    if (!fileData || !mimeType) {
        throw new Error('Missing fileData or mimeType');
    }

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
      You are an expert data extraction AI. The user has provided an image or PDF document. 
      Your task is to extract the relevant information from this document and map it to a structured JSON object.
      You MUST return ONLY a valid JSON object matching this exact structure:
      ${schemaInstruction}
      Do not wrap in markdown tags like \`\`\`json.
      If a specific piece of information is missing from the document, leave the field empty ("" or 0).
    `;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`;
    
    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: systemInstruction },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: fileData
                }
              }
            ]
          }
        ],
        generationConfig: {
          response_mime_type: "application/json"
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', errorText);
      throw new Error(`Gemini API failed: ${response.statusText}`);
    }

    const result = await response.json();
    const extractedText = result.candidates[0].content.parts[0].text;
    
    let parsedData = {};
    try {
      parsedData = JSON.parse(extractedText);
    } catch (e) {
      console.error('Failed to parse Gemini output as JSON:', extractedText);
      throw new Error('Failed to parse AI response');
    }

    return new Response(
      JSON.stringify(parsedData),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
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
