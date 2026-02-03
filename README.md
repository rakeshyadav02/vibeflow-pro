<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# VibeFlow Pro

**Autonomous Full-Stack Architect Powered by Gemini 3 Pro**

## 📋 Project Purpose

VibeFlow Pro is an AI-powered application blueprint generator that transforms project ideas into comprehensive technical blueprints. Using Google's Gemini 3 Pro AI model with advanced reasoning capabilities, it orchestrates multiple specialized AI agents to analyze, design, and verify your project vision.

### What It Does

VibeFlow Pro takes your project idea and runs it through a sophisticated pipeline of autonomous agents:

1. **Understanding Agent** - Analyzes your project vision and defines core goals, constraints, and success metrics
2. **Brand Agent** - Generates visual brand identity including color palettes, typography, and AI-generated logos
3. **Reasoning Agent** - Performs deep system architecture analysis with marathon-level thinking to identify components, dependencies, and challenges
4. **Design Agent** - Creates technical stack recommendations and data flow architecture using current (2025-2026) library versions
5. **Verification Agent** - Validates the entire blueprint for consistency and completeness

### Key Features

✨ **Creative Autopilot** - Intelligent project ideation with AI guidance  
🧠 **Marathon Reasoning** - Extended thinking for deep technical analysis  
🎨 **Brand Generation** - AI-powered logo and identity creation  
📊 **Technical Blueprint** - Complete architecture and tech stack recommendations  
✅ **Automated Verification** - Quality assurance across all generated outputs  

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **Gemini API Key** from a paid GCP project with Gemini 3 Pro access

### Installation & Setup

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your API key:**
   - Open the `.env` file in the project root
   - Replace the existing key with your Gemini API key:
     ```
     VITE_GEMINI_API_KEY=your_actual_api_key_here
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in your browser:**
   - Navigate to `http://localhost:3000/`
   - Enter your project vision and watch the agents work

### Build for Production

```bash
npm run build
```

This generates an optimized build in the `dist/` directory.

### Preview Production Build

```bash
npm preview
```

## 🏗️ Project Architecture

### Tech Stack

- **Frontend:** React 19 with Vite
- **AI Engine:** Google Generative AI (@google/genai)
- **Styling:** Tailwind CSS
- **Build Tool:** Vite 6.2.0

### Project Structure

```
vibeflow-pro/
├── components/
│   ├── AgentStatus.jsx      # Real-time agent status display
│   ├── InputForm.jsx         # Project vision input form
│   ├── Layout.jsx            # Application layout wrapper
│   └── OutputPanel.jsx       # Blueprint results display
├── services/
│   └── geminiService.js      # AI orchestration service
├── App.jsx                   # Main application component
├── index.jsx                 # React entry point
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
├── jsconfig.json             # JavaScript configuration
├── package.json              # Project dependencies
├── types.js                  # Type definitions
├── metadata.json             # App metadata
└── .env                      # Environment variables
```

## 🔑 Environment Variables

The application requires the following environment variable:

- `VITE_GEMINI_API_KEY` - Your Google Gemini API key (required for accessing Gemini 3 Pro)

⚠️ **Important:** The `VITE_` prefix is required for Vite to expose the variable to the frontend.

## 📝 How to Use

1. **Enter Your Project Vision** - Describe what you want to build in the Project Vision textarea
2. **Click "Build Blueprint"** - The application will:
   - Show real-time progress as each agent completes
   - Display the analysis from understanding, brand, reasoning, and design phases
   - Generate a comprehensive technical blueprint
3. **Review Results** - Check the generated blueprint for:
   - Project title and goals
   - Brand identity assets (colors, typography, logo)
   - Architecture components and dependencies
   - Recommended tech stack
   - Verification results

## ⚙️ Development

### Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Create optimized production build
- `npm run preview` - Preview the production build locally

### API Integration

The application integrates with Google's Gemini API through the `VibeFlowOrchestrator` service in `services/geminiService.js`. This orchestrator:

- Manages API authentication
- Coordinates multi-agent pipeline execution
- Handles JSON schema validation
- Manages extended thinking budgets for deep reasoning

## 🔒 API Key Setup

To get your Gemini API key:

1. Visit [Google AI Studio](https://ai.google.dev/)
2. Create an API key for your project
3. Ensure Gemini 3 Pro is enabled in your GCP project
4. Add the key to your `.env` file as shown above

**Note:** Free tier keys may have limitations. For full access to Gemini 3 Pro's advanced features, use an API key from a paid GCP project.

## 📚 Learn More

- [Gemini API Documentation](https://ai.google.dev/gemini-api/docs)
- [Google Generative AI Python SDK](https://github.com/google-gemini/generative-ai-python)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

## 🐛 Troubleshooting

**Issue:** "API key not found" error
- **Solution:** Ensure `VITE_GEMINI_API_KEY` is properly set in your `.env` file and the dev server has been restarted

**Issue:** "Gemini 3 Pro not available" error
- **Solution:** Confirm your GCP project has Gemini 3 Pro enabled and you're using a paid API key

**Issue:** Hot reload not working
- **Solution:** Check that the `.env` file is in the project root and restart the dev server with `npm run dev`

## 📄 License

This project is provided as-is. Respect Google's API terms of service and licensing agreements.

## 🤝 Support

For issues with the Gemini API, visit the [Google AI Forum](https://discuss.ai.google.dev/)
