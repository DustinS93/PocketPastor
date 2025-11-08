# Pocket Pastor

A compassionate web application that provides spiritual guidance through God's Word. Share what's on your heart and receive relevant Bible verses and personalized pastoral advice.

## Features

- **AI-Powered Understanding**: Uses Claude AI for deep semantic understanding of your situation (optional)
- **Relevant Bible Verses**: Receive 3-4 carefully selected verses that speak to your situation
- **Personalized Pastoral Advice**: Get heartfelt, contextual guidance that addresses your specific circumstances
- **Fallback Mode**: Works with keyword matching if AI is not configured
- **Beautiful Interface**: Clean, peaceful design focused on your spiritual needs

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Anthropic API Key (optional, for AI-powered responses)

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

### Configuration

#### Option 1: AI-Powered Mode (Recommended)

For the best experience with semantic understanding:

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Create a `.env` file in the project root:

```bash
cp .env.example .env
```

3. Edit `.env` and add your API key:

```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

#### Option 2: Keyword Matching Mode

Skip the API key setup - the app will automatically use keyword-based matching.

### Running the Application

```bash
npm start
```

Open your browser and visit: **http://localhost:3000**

## How It Works

### AI-Powered Mode (with API key)
- Claude AI semantically understands your situation
- Intelligently selects the most relevant Bible verses
- Generates deeply personalized pastoral advice
- Responds to nuance, emotion, and context

### Keyword Matching Mode (without API key)
- Pattern matching identifies topics from your input
- Selects verses based on keyword relevance
- Provides contextual advice using templates
- Still provides helpful guidance

## Example Usage

Try sharing situations like:
- "I'm anxious about my job interview tomorrow"
- "Struggling with forgiving someone who hurt me deeply"
- "Feeling lost in my career and don't know which path to take"
- "My family is going through a really difficult time"
- "I'm dealing with grief after losing a loved one"

## Project Structure

```
pocket-pastor/
├── public/
│   └── index.html          # Web interface
├── src/
│   ├── aiService.js        # Claude AI integration
│   ├── guidanceService.js  # Main guidance logic
│   └── verseDatabase.js    # Bible verse database
├── .env.example            # Environment template
├── index.js                # Express server
├── package.json            # Dependencies
└── README.md               # This file
```

## Topics Covered

- Anxiety & Stress
- Fear & Courage
- Hope & Future
- Strength & Weakness
- Forgiveness & Guilt
- Peace & Comfort
- Guidance & Decisions
- Love & Relationships
- Grief & Loss
- Loneliness
- Patience & Waiting
- Trust & Faith
- Wisdom

## Technical Details

- **Backend**: Node.js + Express
- **AI**: Anthropic Claude API (Sonnet 3.5)
- **Frontend**: Vanilla JavaScript
- **Bible Verses**: 100+ curated verses organized by topic

## License

ISC
# PocketPastor
