# Heater Efficiency Calculator

An AI-powered web application for calculating industrial fired heater efficiency. Features 406 validated formulas, real-time performance analysis, and an intelligent chatbot that visually interacts with the interface.

**Live Demo:** [eprom-heater-ai-engineer.vercel.app](https://eprom-heater-ai-engineer-amsamms-projects.vercel.app)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Build Tool** | Vite 5 |
| **UI Framework** | Bootstrap 5.3 (Maxton template) |
| **Styling** | SCSS/Sass with custom fire theme |
| **Charts** | ApexCharts |
| **Language** | Vanilla JavaScript (ES Modules) |
| **AI/LLM** | Claude API (Anthropic) via tool-use loop |
| **Backend** | Vercel Serverless Functions |
| **Hosting** | Vercel |
| **Source Control** | GitHub |

No React, Vue, or Angular - pure vanilla JS for maximum performance.

## Features

### Calculation Engine
- **406 formulas** translated from Excel/Python to JavaScript
- **100% accuracy** validated against 20 test scenarios
- **~15ms** calculation time for all 406 formulas
- Custom formula translator (Excel syntax to JS)
- Topological dependency resolver (Kahn's algorithm)

### Input Parameters (43 fields in 5 sections)
- **Operation Data** - Fuel flow, temperatures, O2 analyzer
- **Fuel Gas Composition** - C1-C6+, N2, H2, CO, CO2, H2S
- **Trends** - Burner/draft pressure, skin temperatures
- **CEMS** - Emission monitoring (Dust, SOx, NOx, CO)
- **Constants** - Sea level pressure, humidity, altitude, radiation loss

### Key Performance Indicators
- Thermal Efficiency (%)
- Fuel Efficiency (%)
- Excess Air (%)
- GHG Rate (Ton CO2/h)

### AI Chatbot (EPROM AI Companion)
- **Swappable LLM provider** - Claude now, Gemini/OpenAI/local LLM ready
- **7 AI tools** - Fill inputs, trigger calculate, read results, load scenarios, scroll to sections, show insights
- **Visual actions** - AI cursor animates to fields, types values character-by-character, clicks buttons
- **7 scenario presets** - Design baseline, optimal, stress test, high/low efficiency, high excess air, rich fuel
- **Analysis engine** - What-if analysis, sensitivity testing, anomaly detection
- **Context-aware suggestions** - Quick action chips change based on app state
- **Markdown rendering** - Code blocks, bold, italic, lists in chat messages

### UI/UX
- Dark fire-themed design with orange/red gradients
- Video background (oil refinery night scene)
- Fire embers overlay with blend mode
- Ambient fire sound with toggle
- Collapsible input cards
- Sidebar navigation with section scrolling
- Responsive design (desktop + mobile)
- Light/dark theme toggle

## Project Structure

```
heater_effe_html_trial/
├── index.html                          # Main HTML
├── vite.config.js                      # Vite config with dev proxy
├── vercel.json                         # Vercel deployment config
├── package.json
├── api/
│   └── chat.js                         # Serverless function (Claude API proxy)
├── src/
│   ├── main.js                         # App entry point
│   ├── styles/
│   │   ├── main.scss                   # Main styles (800+ lines)
│   │   └── _ai-chat.scss              # AI chat styles
│   ├── data/
│   │   └── defaults.js                 # 43 input field metadata & defaults
│   ├── engine/
│   │   ├── heater-engine.js            # Calculation engine
│   │   ├── formula-specs.js            # 406 formula specifications
│   │   ├── translator.js               # Excel-to-JS formula translator
│   │   └── dependency-resolver.js      # Topological sort resolver
│   ├── components/
│   │   └── ui-manager.js               # UI rendering & interaction
│   └── ai/
│       ├── chat-interface.js           # Chat orchestrator (tool-use loop)
│       ├── chat-renderer.js            # Message rendering & quick chips
│       ├── visual-actions.js           # AI cursor & typing animations
│       ├── analysis-engine.js          # What-if, sensitivity, anomalies
│       ├── system-prompt.js            # Dynamic system prompt builder
│       ├── tool-definitions.js         # 7 Claude tool schemas
│       ├── scenario-presets.js         # 7 predefined scenarios
│       ├── llm-provider.js             # Provider factory
│       └── providers/
│           ├── base-provider.js        # Abstract LLM interface
│           └── claude-provider.js      # Claude implementation
├── tests/
│   ├── accuracy-test.js                # Accuracy validation suite
│   └── fixtures/                       # 20 test scenarios (JSON)
└── public/
    ├── assets/
    │   ├── images/                     # EPROM logo, icons
    │   └── media/                      # Video bg, embers, fire sound
    └── vendor/                         # Bootstrap, ApexCharts, MetisMenu
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### Local Development

```bash
# Clone
git clone https://github.com/Amsamms/heater-effe-html-trial.git
cd heater-effe-html-trial

# Install
npm install

# Start dev server
npm run dev
```

App runs at `http://localhost:5173`

### With AI Chatbot (requires API key)

```bash
# Add your Anthropic API key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local

# Run Vercel dev server (serves /api/chat)
vercel dev

# In another terminal, run Vite
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

```bash
# Link project
vercel link

# Add API key
vercel env add ANTHROPIC_API_KEY

# Deploy
vercel --prod
```

## AI Model Configuration

Default model: **Haiku 4.5** (most cost-effective)

To switch models, click the EPROM logo in the chat panel header **10 times quickly** to reveal a hidden model selector with:
- Haiku 4.5 (Economy - default)
- Sonnet 4.5 (Balanced)
- Opus 4.6 (Premium)

Selection persists in localStorage.

## Accuracy

Validated against the original Python/Excel calculator across 20 diverse scenarios:

| Metric | Result |
|--------|--------|
| Scenarios tested | 20 |
| Pass rate | 100% |
| Field-level accuracy | 100% |
| Avg calculation time | 4.8ms |

## Author

**Ahmed Mohamed Sabri**
- GitHub: [@amsamms](https://github.com/amsamms)
- Company: EPROM - Egyptian Projects Operation & Maintenance

## License

MIT
