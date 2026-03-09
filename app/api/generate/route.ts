import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { image, framework } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Extract base64 data and media type
    const matches = image.match(/^data:([^;]+);base64,(.+)$/);
    if (!matches) {
      return NextResponse.json(
        { error: 'Invalid image format' },
        { status: 400 }
      );
    }

    const mediaType = matches[1];
    const base64Data = matches[2];

    const prompt = `You are an expert frontend developer. Analyze this screenshot and generate clean, production-ready code.

Requirements:
1. Use ${framework === 'react' ? 'React with TypeScript and TailwindCSS' : 'HTML with Tailwind CDN'}
2. Match the layout, spacing, colors, typography, and styling exactly
3. Use semantic HTML elements
4. Make it fully responsive
5. Include hover states and transitions where appropriate
6. Use modern best practices
7. DO NOT include any explanations, just return the code
8. For React: Export a default function component
9. For HTML: Include the full HTML structure with Tailwind CDN

Analyze the screenshot carefully and generate the code:`;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const result = await model.generateContent([
      { inlineData: { mimeType: mediaType, data: base64Data } },
      prompt,
    ]);

    const generatedCode = result.response.text();

    // Clean up the code (remove markdown code blocks if present)
    let cleanCode = generatedCode.trim();
    if (cleanCode.startsWith('```')) {
      cleanCode = cleanCode.replace(/^```[a-z]*\n/, '').replace(/\n```$/, '');
    }

    return NextResponse.json({
      code: cleanCode,
      framework,
    });
  } catch (error) {
    console.error('Error generating code:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error details:', errorMessage);
    return NextResponse.json(
      { error: 'Failed to generate code', details: errorMessage },
      { status: 500 }
    );
  }
}
