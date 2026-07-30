import React from 'react';
import { renderToStream } from '@react-pdf/renderer';
import { BusinessReportPDF } from '@/components/checkup/pdf-report';

export async function POST(req: Request) {
  try {
    const { data, results } = await req.json();

    const stream = await renderToStream(<BusinessReportPDF data={data} results={results} />);
    
    // Convert Node.js Readable stream to a Buffer
    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);

    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="business-report.pdf"',
      },
    });
  } catch (err) {
    console.error("PDF ERROR", err);
    return new Response(JSON.stringify({ error: "Failed to generate PDF" }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
