/**
 * Guidance Service
 * Analyzes user situations and provides relevant Bible verses and pastoral advice
 */

const { verseDatabase, topicKeywords } = require('./verseDatabase');

/**
 * Analyzes text and identifies relevant topics with weighted scoring
 */
function identifyTopics(text) {
  const lowerText = text.toLowerCase();
  const matchedTopics = [];

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    let score = 0;
    const matches = [];

    keywords.forEach(keyword => {
      // Check for exact word match (higher weight)
      const wordBoundaryRegex = new RegExp(`\\b${keyword}\\b`, 'i');
      if (wordBoundaryRegex.test(lowerText)) {
        score += 3;
        matches.push(keyword);
      }
      // Check for partial match (lower weight)
      else if (lowerText.includes(keyword)) {
        score += 1;
        matches.push(keyword);
      }
    });

    if (score > 0) {
      matchedTopics.push({
        topic,
        score,
        matchedKeywords: matches
      });
    }
  }

  // Sort by score (highest first)
  matchedTopics.sort((a, b) => b.score - a.score);

  return matchedTopics;
}

/**
 * Extracts key context from the user's situation
 */
function extractContext(situation) {
  const context = {
    hasQuestion: situation.includes('?'),
    mentionsJob: /\b(job|work|career|employment|boss|colleague)\b/i.test(situation),
    mentionsFamily: /\b(family|parent|mother|father|child|son|daughter|spouse|husband|wife)\b/i.test(situation),
    mentionsRelationship: /\b(relationship|friend|marriage|dating|boyfriend|girlfriend)\b/i.test(situation),
    mentionsHealth: /\b(health|sick|illness|disease|pain|doctor|hospital)\b/i.test(situation),
    mentionsFuture: /\b(future|tomorrow|next|upcoming|soon|will be)\b/i.test(situation),
    mentionsPast: /\b(past|ago|before|used to|regret|mistake)\b/i.test(situation),
    mentionsDecision: /\b(decide|decision|choice|choose|should I)\b/i.test(situation),
    mentionsFaith: /\b(faith|belief|believe|prayer|pray|church|god)\b/i.test(situation)
  };
  return context;
}

/**
 * Selects verses that best match the situation
 */
function selectVerses(topics, situation, context) {
  const allRelevantVerses = [];

  // Gather verses from top matched topics
  const topicsToConsider = topics.slice(0, 5); // Consider top 5 topics

  topicsToConsider.forEach(({ topic }) => {
    if (verseDatabase[topic]) {
      verseDatabase[topic].forEach(verse => {
        allRelevantVerses.push({
          ...verse,
          topic,
          relevanceScore: 0
        });
      });
    }
  });

  // Score verses based on additional context
  allRelevantVerses.forEach(verse => {
    const verseText = verse.text.toLowerCase();

    // Boost score if verse mentions similar concepts to situation
    if (context.mentionsJob && /work|labor/i.test(verseText)) verse.relevanceScore += 2;
    if (context.mentionsFamily && /father|child|family/i.test(verseText)) verse.relevanceScore += 2;
    if (context.mentionsFuture && /future|tomorrow|plan/i.test(verseText)) verse.relevanceScore += 2;
    if (context.mentionsDecision && /way|path|guide|direct/i.test(verseText)) verse.relevanceScore += 2;

    // Prioritize verses from highest scoring topics
    const topicIndex = topicsToConsider.findIndex(t => t.topic === verse.topic);
    verse.relevanceScore += (5 - topicIndex) * 2;
  });

  // Sort by relevance and select top 3-4 verses
  allRelevantVerses.sort((a, b) => b.relevanceScore - a.relevanceScore);
  const numVerses = Math.min(4, Math.max(3, allRelevantVerses.length));
  const selectedVerses = allRelevantVerses.slice(0, numVerses);

  // If no topics matched, provide encouraging verses
  if (selectedVerses.length === 0) {
    return [
      verseDatabase.hope[0],
      verseDatabase.strength[1],
      verseDatabase.peace[0]
    ];
  }

  return selectedVerses.map(v => ({ text: v.text, reference: v.reference }));
}

/**
 * Generates personalized pastoral advice based on the situation
 */
function generateAdvice(topics, situation, context) {
  // Extract key phrases from the situation
  const situationWords = situation.toLowerCase().split(/\s+/);

  if (topics.length === 0) {
    return `Thank you for sharing what's on your heart. God sees exactly where you are right now and what you're facing. Even when we don't have all the answers or can't find the right words, He understands. I encourage you to pour out your heart to Him in prayer—be honest about your feelings, your questions, and your needs. He is faithful and will meet you right where you are. Remember, His presence is with you in this moment.`;
  }

  const primaryTopic = topics[0].topic;
  const secondaryTopics = topics.slice(1, 3).map(t => t.topic);

  // Build personalized opening
  let advice = '';

  // Acknowledge their specific situation
  if (context.mentionsJob) {
    advice += "I hear that you're going through a challenging time in your work life. ";
  } else if (context.mentionsFamily) {
    advice += "Family situations can be deeply challenging, and I'm glad you're seeking guidance. ";
  } else if (context.mentionsRelationship) {
    advice += "Relationships are so important, and it's clear this one weighs heavily on your heart. ";
  } else if (context.mentionsHealth) {
    advice += "Health concerns can be scary and overwhelming. ";
  } else if (context.mentionsPast) {
    advice += "It takes courage to face what's behind us. ";
  } else {
    advice += "Thank you for sharing what you're going through. ";
  }

  // Add topic-specific guidance with more personalization
  const adviceTemplates = {
    anxiety: `The anxiety you're experiencing is real, but you don't have to face it alone. God invites you to cast every worry—including this one—on Him because He cares deeply about you. ${context.mentionsFuture ? "Even though the future feels uncertain, " : ""}Try this: when anxious thoughts come, pause and take them directly to God in prayer. Name your specific concerns to Him. His peace, which goes beyond our human understanding, will guard your heart and mind. Consider also reaching out to someone you trust—carrying this burden alone only makes it heavier.`,

    fear: `The fear you're feeling is understandable${context.hasQuestion ? ", and it's good that you're seeking answers" : ""}. But here's the truth: God has not given you a spirit of fear, but of power, love, and a sound mind. ${context.mentionsFuture ? "Whatever you're facing ahead, " : ""}You don't have to face this afraid. God goes before you and stands beside you. When fear whispers lies, speak God's promises out loud. Remind yourself of His faithfulness—look back at how He's carried you before, and trust He will do it again.`,

    strength: `${context.mentionsJob || context.mentionsHealth ? "What you're going through would exhaust anyone. " : ""}Feeling weak or depleted isn't a sign of failure—it's actually an invitation. It's in our weakness that God's strength is made perfect. You weren't meant to carry this alone or in your own power. Lean fully on Him. Rest in His presence, even if just for a few moments today. Ask Him to renew your strength. Isaiah promises that those who wait on the Lord will soar like eagles—they'll run and not grow weary. That's available to you right now.`,

    hope: `${context.mentionsPast ? "I know the past may look dark, and " : ""}When circumstances look bleak, it's hard to see beyond them. But God is still writing your story, and He hasn't finished yet. He declares that His plans for you are good—plans to give you hope and a future. This situation you're in? God is working in it, even if you can't see how yet. Don't let this temporary chapter define your whole story. ${context.mentionsFaith ? "Keep your faith anchored in Him. " : ""}Hold onto hope, stay connected to Him through prayer and His Word, and watch for the ways He's working—they may surprise you.`,

    forgiveness: `${context.mentionsPast ? "What happened in the past doesn't have to define your future. " : ""}Forgiveness is both powerful and difficult. ${/guilt|shame|regret/i.test(situation) ? "If you're struggling with guilt or shame, hear this: God's forgiveness is complete. When you confess your sins, He is faithful to forgive and cleanse you completely—He separates your sins from you as far as the east is from the west. You are forgiven. " : ""}${/forgive someone|hurt me|they/i.test(situation) ? "If you need to forgive someone who hurt you, know that forgiveness is a journey, not a single moment. It's a choice you make, sometimes daily, to release the debt they owe you. " : ""}Ask God to help you with this—forgiveness is often impossible in our own strength, but possible with His help. It's a gift you give yourself as much as the other person.`,

    peace: `The turmoil you're experiencing${context.mentionsJob ? " in your work situation" : context.mentionsFamily ? " in your family" : ""} doesn't have to rule your inner life. God offers a peace that isn't dependent on your circumstances being perfect—it's a peace that comes from His presence. Right now, even in this moment, His peace is available to you. Create space today for quiet with Him. Practice gratitude for the good things, even small ones. Turn your thoughts toward what's true, noble, and right. As you do this, His peace will stand guard over your heart and mind.`,

    guidance: `${context.mentionsDecision ? "Making this decision " : "Finding your way forward "}feels overwhelming, doesn't it? ${context.hasQuestion ? "The questions you have are important ones. " : ""}God promises to guide you—He wants to show you the path forward even more than you want to find it. Here's what to do: Spend time in His Word and let it speak to your situation. Pray specifically about ${context.mentionsJob ? "this work decision" : context.mentionsRelationship ? "this relationship" : "this choice"}. Seek wisdom from mature believers who know you well. Pay attention to the peace you feel—God often guides through His peace. Trust that as you submit your ways to Him, He will direct your path. The answer may not come immediately, but it will come.`,

    love: `You are deeply, unconditionally loved by God—not because of anything you've done or will do, but simply because you are His. ${/unloved|rejected|alone/i.test(situation) ? "Even if you're feeling unloved or rejected by people, God's love for you never wavers. " : ""}His love is perfect, unfailing, and eternal. Let that truth sink deep into your heart today. ${context.mentionsRelationship ? "In your relationships with others, let God's love flow through you. " : ""}Draw near to Him and let Him remind you of your infinite worth in His eyes. You are treasured.`,

    grief: `${context.mentionsHealth || /death|died|loss/i.test(situation) ? "The loss you're experiencing is profound, and " : ""}Grief is a sacred, necessary process—don't let anyone rush you through it or minimize your pain. God is close to you right now, even if it doesn't feel like it. He sees every tear you cry and knows every ache in your heart. It's okay to not be okay. It's okay to mourn. Jesus himself wept when Lazarus died. Give yourself permission to feel your grief fully. Reach out for support—you don't have to walk this path alone. Healing will come, but it takes time. Be patient with yourself as God gently binds up your wounds.`,

    loneliness: `Even in your loneliness, you are not alone—God is with you in this very moment. He sees you, knows you completely, and loves you deeply. ${context.mentionsRelationship || context.mentionsFamily ? "When human relationships disappoint or distance grows, " : ""}God's presence never leaves. That said, He also created you for community with others. ${context.mentionsFaith ? "Consider connecting with a church or small group where you can find genuine fellowship. " : "Reach out to someone—even a simple text or call. "}Sometimes we need both God's presence and human connection. Know that He is working to surround you with people who will love and support you.`,

    patience: `Waiting is so hard, especially ${context.mentionsFuture ? "when the future feels uncertain" : "when you're ready for things to change now"}. But God's timing is perfect, even when it doesn't match your timeline. This season of waiting isn't wasted time—God is working in ways you can't see yet. Use this time to grow deeper in your relationship with Him, to prepare for what's ahead, and to trust His character more fully. Remember: delays are not denials. God may be protecting you from something, preparing you for something, or perfecting something. Trust His timing.`,

    trust: `${context.hasQuestion || /doubt|uncertain/i.test(situation) ? "Your doubts and questions are honest, and God can handle them. " : ""}Trust doesn't mean having perfect faith or no questions—it means taking the next small step of obedience even when you can't see the whole path. ${context.mentionsPast ? "Look back at how God has been faithful in your past. " : ""}Let that history encourage you to trust Him with what you're facing now. When doubt creeps in, bring it honestly to God in prayer. He's big enough for your questions and fears. Trust is built one step at a time.`,

    wisdom: `${context.mentionsDecision ? "The decision you're facing requires wisdom beyond your own understanding. " : ""}God promises to give wisdom generously to all who ask. Don't hesitate to come to Him with your specific questions about ${context.mentionsJob ? "your career" : context.mentionsRelationship ? "your relationships" : "your situation"}. Seek His wisdom through prayer and through His Word. Talk to mature believers who can offer godly counsel. Remember that God's wisdom may look different from worldly wisdom—it may not always make sense to others, but it will always be best for you. Ask Him for wisdom, and trust that He will provide it.`,

    comfort: `Your pain matters deeply to God. He is the God of all comfort, the Father of compassion, and He longs to bring you solace in what you're going through${context.mentionsHealth ? " with your health" : context.mentionsFamily ? " with your family" : ""}. It's okay to not be okay right now. Healing takes time, and God is patient with your process. Allow yourself to receive comfort from His Word, from His presence, and from His people. He promises to be close to the brokenhearted and to bind up your wounds. Let Him hold you right now. Trust that He will bring healing to your broken heart, one day at a time.`,

    courage: `${context.mentionsFuture ? "What lies ahead " : "What you're facing "}takes real courage${context.mentionsJob ? " in your work life" : context.mentionsRelationship ? " in this relationship" : ""}. Courage isn't the absence of fear—it's moving forward despite the fear. God has commanded you to be strong and courageous, and He backs up that command with His presence. You can face this because He goes before you and walks beside you. Take courage from His promises. Step forward in faith, one brave moment at a time. You're stronger than you think, especially with Him empowering you.`
  };

  advice += (adviceTemplates[primaryTopic] || adviceTemplates.hope);

  // Add secondary encouragement if multiple topics are relevant
  if (secondaryTopics.length > 0 && secondaryTopics.includes('hope')) {
    advice += ` Remember, God is working all things together for your good. Keep holding onto hope.`;
  } else if (secondaryTopics.includes('strength')) {
    advice += ` Draw strength from Him—He will sustain you through this.`;
  } else if (secondaryTopics.includes('peace')) {
    advice += ` May His peace, which surpasses all understanding, fill your heart today.`;
  }

  return advice;
}

/**
 * Main function to provide spiritual guidance
 * Uses AI when available, falls back to keyword matching
 */
async function provideGuidance(situation) {
  // Try to use AI service first
  const { analyzeWithAI, initializeAI } = require('./aiService');

  if (initializeAI()) {
    try {
      console.log('Using AI service for semantic understanding...');
      const aiGuidance = await analyzeWithAI(situation);
      return aiGuidance;
    } catch (error) {
      console.error('AI service failed, falling back to keyword matching:', error.message);
      // Fall through to keyword-based approach
    }
  } else {
    console.log('AI service not available, using keyword matching...');
  }

  // Fallback: Use keyword-based approach
  const context = extractContext(situation);
  const topics = identifyTopics(situation);
  const verses = selectVerses(topics, situation, context);
  const advice = generateAdvice(topics, situation, context);

  return {
    verses,
    advice,
    topics: topics.map(t => t.topic)
  };
}

/**
 * Legacy synchronous version for backward compatibility
 */
function provideGuidanceSync(situation) {
  const context = extractContext(situation);
  const topics = identifyTopics(situation);
  const verses = selectVerses(topics, situation, context);
  const advice = generateAdvice(topics, situation, context);

  return {
    verses,
    advice,
    topics: topics.map(t => t.topic)
  };
}

module.exports = { provideGuidance, provideGuidanceSync };
