/**
 * Bible Verse Database
 * Organized by topics and life situations
 */

const verseDatabase = {
  anxiety: [
    {
      text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
      reference: "Philippians 4:6-7"
    },
    {
      text: "Cast all your anxiety on him because he cares for you.",
      reference: "1 Peter 5:7"
    },
    {
      text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
      reference: "John 14:27"
    },
    {
      text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
      reference: "Matthew 6:34"
    },
    {
      text: "When anxiety was great within me, your consolation brought me joy.",
      reference: "Psalm 94:19"
    }
  ],
  fear: [
    {
      text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
      reference: "2 Timothy 1:7"
    },
    {
      text: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?",
      reference: "Psalm 27:1"
    },
    {
      text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
      reference: "Isaiah 41:10"
    },
    {
      text: "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",
      reference: "Psalm 23:4"
    },
    {
      text: "Say to those with fearful hearts, 'Be strong, do not fear; your God will come, he will come with vengeance; with divine retribution he will come to save you.'",
      reference: "Isaiah 35:4"
    }
  ],
  strength: [
    {
      text: "I can do all this through him who gives me strength.",
      reference: "Philippians 4:13"
    },
    {
      text: "The Lord is my strength and my shield; my heart trusts in him, and he helps me. My heart leaps for joy, and with my song I praise him.",
      reference: "Psalm 28:7"
    },
    {
      text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
      reference: "Isaiah 40:31"
    }
  ],
  hope: [
    {
      text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
      reference: "Jeremiah 29:11"
    },
    {
      text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
      reference: "Romans 15:13"
    },
    {
      text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
      reference: "Romans 8:28"
    },
    {
      text: "Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God.",
      reference: "Psalm 42:11"
    },
    {
      text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
      reference: "Isaiah 40:31"
    }
  ],
  forgiveness: [
    {
      text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
      reference: "1 John 1:9"
    },
    {
      text: "Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.",
      reference: "Colossians 3:13"
    },
    {
      text: "For if you forgive other people when they sin against you, your heavenly Father will also forgive you.",
      reference: "Matthew 6:14"
    }
  ],
  peace: [
    {
      text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.",
      reference: "Isaiah 26:3"
    },
    {
      text: "Let the peace of Christ rule in your hearts, since as members of one body you were called to peace. And be thankful.",
      reference: "Colossians 3:15"
    },
    {
      text: "The Lord gives strength to his people; the Lord blesses his people with peace.",
      reference: "Psalm 29:11"
    }
  ],
  guidance: [
    {
      text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
      reference: "Proverbs 3:5-6"
    },
    {
      text: "Whether you turn to the right or to the left, your ears will hear a voice behind you, saying, 'This is the way; walk in it.'",
      reference: "Isaiah 30:21"
    },
    {
      text: "I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.",
      reference: "Psalm 32:8"
    }
  ],
  love: [
    {
      text: "And now these three remain: faith, hope and love. But the greatest of these is love.",
      reference: "1 Corinthians 13:13"
    },
    {
      text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
      reference: "John 3:16"
    },
    {
      text: "There is no fear in love. But perfect love drives out fear, because fear has to do with punishment. The one who fears is not made perfect in love.",
      reference: "1 John 4:18"
    }
  ],
  grief: [
    {
      text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
      reference: "Psalm 34:18"
    },
    {
      text: "Blessed are those who mourn, for they will be comforted.",
      reference: "Matthew 5:4"
    },
    {
      text: "He heals the brokenhearted and binds up their wounds.",
      reference: "Psalm 147:3"
    },
    {
      text: "Weeping may stay for the night, but rejoicing comes in the morning.",
      reference: "Psalm 30:5"
    },
    {
      text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.",
      reference: "Revelation 21:4"
    }
  ],
  loneliness: [
    {
      text: "The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.",
      reference: "Deuteronomy 31:8"
    },
    {
      text: "A father to the fatherless, a defender of widows, is God in his holy dwelling. God sets the lonely in families.",
      reference: "Psalm 68:5-6"
    },
    {
      text: "And surely I am with you always, to the very end of the age.",
      reference: "Matthew 28:20"
    }
  ],
  patience: [
    {
      text: "Be patient, then, brothers and sisters, until the Lord's coming. See how the farmer waits for the land to yield its valuable crop, patiently waiting for the autumn and spring rains.",
      reference: "James 5:7"
    },
    {
      text: "But if we hope for what we do not yet have, we wait for it patiently.",
      reference: "Romans 8:25"
    },
    {
      text: "The end of a matter is better than its beginning, and patience is better than pride.",
      reference: "Ecclesiastes 7:8"
    }
  ],
  trust: [
    {
      text: "When I am afraid, I put my trust in you. In God, whose word I praise—in God I trust and am not afraid. What can mere mortals do to me?",
      reference: "Psalm 56:3-4"
    },
    {
      text: "Commit your way to the Lord; trust in him and he will do this: He will make your righteous reward shine like the dawn, your vindication like the noonday sun.",
      reference: "Psalm 37:5-6"
    },
    {
      text: "Trust in the Lord forever, for the Lord, the Lord himself, is the Rock eternal.",
      reference: "Isaiah 26:4"
    }
  ],
  wisdom: [
    {
      text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
      reference: "James 1:5"
    },
    {
      text: "The fear of the Lord is the beginning of wisdom, and knowledge of the Holy One is understanding.",
      reference: "Proverbs 9:10"
    },
    {
      text: "For the Lord gives wisdom; from his mouth come knowledge and understanding.",
      reference: "Proverbs 2:6"
    }
  ],
  comfort: [
    {
      text: "Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort, who comforts us in all our troubles.",
      reference: "2 Corinthians 1:3-4"
    },
    {
      text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",
      reference: "Psalm 23:4"
    },
    {
      text: "Come to me, all you who are weary and burdened, and I will give you rest.",
      reference: "Matthew 11:28"
    }
  ],
  courage: [
    {
      text: "Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.",
      reference: "Deuteronomy 31:6"
    },
    {
      text: "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
      reference: "Joshua 1:9"
    },
    {
      text: "Wait for the Lord; be strong and take heart and wait for the Lord.",
      reference: "Psalm 27:14"
    }
  ]
};

// Keywords associated with each topic
const topicKeywords = {
  anxiety: ['anxious', 'anxiety', 'worried', 'worry', 'nervous', 'stressed', 'stress', 'overwhelmed', 'panic'],
  fear: ['afraid', 'fear', 'scared', 'frightened', 'terrified', 'intimidated'],
  strength: ['weak', 'weakness', 'tired', 'exhausted', 'strength', 'strong', 'energy', 'power'],
  hope: ['hopeless', 'despair', 'future', 'discouraged', 'disappointed', 'lost', 'give up'],
  forgiveness: ['forgive', 'forgiveness', 'guilt', 'guilty', 'shame', 'ashamed', 'regret', 'mistake'],
  peace: ['peace', 'peaceful', 'calm', 'rest', 'restless', 'turmoil', 'chaos'],
  guidance: ['lost', 'direction', 'guidance', 'confused', 'confusion', 'decision', 'choice', 'path', 'way'],
  love: ['love', 'loved', 'loving', 'unloved', 'rejected', 'acceptance', 'relationship'],
  grief: ['grief', 'loss', 'death', 'died', 'mourning', 'mourn', 'sad', 'sadness', 'heartbroken'],
  loneliness: ['lonely', 'alone', 'loneliness', 'isolated', 'abandoned', 'forsaken'],
  patience: ['impatient', 'patience', 'wait', 'waiting', 'hurry', 'rushing'],
  trust: ['trust', 'doubt', 'doubting', 'uncertain', 'uncertainty', 'faith'],
  wisdom: ['wisdom', 'wise', 'understanding', 'knowledge', 'discernment'],
  comfort: ['hurt', 'hurting', 'pain', 'painful', 'suffering', 'comfort', 'heal', 'healing'],
  courage: ['courage', 'courageous', 'brave', 'bravery', 'bold', 'boldness']
};

module.exports = { verseDatabase, topicKeywords };
