/**
 * AI Service
 * Uses OpenRouter API for semantic understanding of user situations
 */

const { verseDatabase } = require('./verseDatabase');

/**
 * Check if OpenRouter is configured
 */
function initializeAI() {
  return !!process.env.OPENROUTER_API_KEY;
}

/**
 * Prepares the verse database as context for the AI
 */
function prepareVerseContext() {
  let context = "Here are the available Bible verses organized by topic:\n\n";

  for (const [topic, verses] of Object.entries(verseDatabase)) {
    context += `${topic.toUpperCase()}:\n`;
    verses.forEach((verse, index) => {
      context += `${index + 1}. "${verse.text}" - ${verse.reference}\n`;
    });
    context += "\n";
  }

  return context;
}

/**
 * Uses OpenRouter AI to analyze situation and provide spiritual guidance
 */
async function analyzeWithAI(situation) {
  if (!initializeAI()) {
    throw new Error('AI service not initialized. Please set OPENROUTER_API_KEY environment variable.');
  }

  const systemPrompt = `You are a compassionate pastoral counselor providing spiritual guidance through God's Word.

Your role is to:
1. Deeply understand the person's situation, emotions, and needs
2. Select 3-4 of the MOST relevant and powerful Bible verses that directly address their specific situation
3. Offer personalized, heartfelt pastoral advice that speaks directly to their circumstances

Guidelines for selecting verses:
- Choose verses that SPECIFICALLY relate to their exact situation, emotions, and struggles
- Look for verses that provide comfort, hope, direction, or truth they need to hear right now
- Include the complete verse text (not just a summary) from the Bible (ESV, NIV, or NKJV translation)
- Ensure each verse meaningfully connects to what they're experiencing
- Prioritize relevance over popularity - find the verses that truly speak to THIS situation

Guidelines for pastoral advice:
- Be warm, empathetic, and personal in your tone
- Reference specific details from their situation in your advice
- Make the guidance feel like it's from a caring pastor who truly understands them
- Connect the verses meaningfully to their specific circumstances
- Offer practical spiritual wisdom and encouragement
- Keep advice concise but deeply meaningful (2-3 paragraphs)
- Acknowledge their pain, fear, or struggle authentically
- Point them toward God's love, presence, and promises
- Avoid generic advice - make it personal to what they shared`;

  const userPrompt = `A person is seeking spiritual guidance. Here's what they shared:

"${situation}"

Please respond with a JSON object containing:
{
  "verses": [
    {"text": "complete verse text word-for-word from the Bible", "reference": "Book Chapter:Verse"},
    {"text": "complete verse text word-for-word from the Bible", "reference": "Book Chapter:Verse"},
    {"text": "complete verse text word-for-word from the Bible", "reference": "Book Chapter:Verse"}
  ],
  "advice": "personalized pastoral guidance that references their specific situation"
}

IMPORTANT:
- Select the 3-4 Bible verses that MOST DIRECTLY and SPECIFICALLY address their situation
- Use your knowledge of the entire Bible to find the best verses for THIS specific situation
- Include the complete, accurate verse text from Scripture
- Make your advice deeply personal and relevant to what they're experiencing`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Pocket Pastor'
      },
      body: JSON.stringify({
        model: 'openrouter/polaris-alpha',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenRouter API error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const responseText = data.choices[0].message.content;

    console.log('Successfully received AI response');

    // Try to parse JSON from the response
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const guidance = JSON.parse(jsonMatch[0]);
      return {
        verses: guidance.verses || [],
        advice: guidance.advice || '',
        topics: [] // AI determines relevance, so topics are implicit
      };
    } else {
      throw new Error('Could not parse AI response');
    }
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    throw error;
  }
}

module.exports = { analyzeWithAI, initializeAI };
