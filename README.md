# 🔥 Heater Efficiency Calculator - Web Application

A stunning, AI-powered web application for calculating industrial heater efficiency. This project transforms a mature Streamlit calculator into a showcase-ready web application with visual AI interactions.

## ✨ Features

### Current (Week 1 - Foundation)
- ✅ **Modern UI**: Dark industrial theme with responsive design
- ✅ **43 Input Parameters**: Organized in 5 intuitive sections
- ✅ **Interactive Form**: Real-time validation and smooth animations
- ✅ **Modular Architecture**: Clean separation of concerns

### Coming Soon
- 🔄 **406 Calculation Formulas**: Port from Python/Excel (Weeks 2-3)
- 🔄 **Beautiful Visualizations**: Plotly.js charts and KPI cards (Weeks 4-5)
- 🔄 **AI Chatbot Assistant**: Claude-powered with visual field filling (Weeks 6-8)
- 🔄 **Visual Animations**: "Show, don't just do" AI interactions (Week 7)
- 🔄 **Production Ready**: Optimized, tested, and deployed (Weeks 9-11)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (Currently using v22.17.0)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd heater_effe_html_trial

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm test          # Run test suite
npm test:ui       # Run tests with UI
```

## 📁 Project Structure

```
heater_effe_html_trial/
├── index.html                 # Main HTML entry point
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite build configuration
├── src/
│   ├── main.js                # Application entry point
│   ├── styles/
│   │   └── main.scss          # SCSS styling system
│   ├── data/
│   │   └── defaults.js        # Input metadata & defaults
│   ├── engine/
│   │   ├── heater-engine.js   # Calculation engine (placeholder)
│   │   └── formulas.js        # 406 formulas (to be created)
│   ├── components/
│   │   └── ui-manager.js      # UI management & rendering
│   └── ai/
│       ├── chat-interface.js  # AI chat system (placeholder)
│       └── visual-actions.js  # Visual animation executor (placeholder)
├── api/
│   └── chat.js                # Serverless AI endpoint (to be created)
├── tests/
│   └── fixtures/              # Test data scenarios
└── public/
    ├── assets/                # Static assets (images, etc.)
    └── data/                  # JSON data files
```

## 🎨 Design System

### Color Palette (Dark Industrial Theme)
- **Primary Background**: `#1a1a2e`
- **Secondary Background**: `#16213e`
- **Tertiary Background**: `#0f3460`
- **Accent Primary**: `#4fc3f7` (Cyan)
- **Accent Secondary**: `#81c784` (Green)
- **Text Primary**: `#eaeaea`
- **Text Secondary**: `#b0bec5`

### Typography
- **Font Family**: Roboto, system fonts
- **Base Size**: 16px
- **Scale**: 0.875rem (small) → 2rem (xxl)

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧮 Input Parameters (43 Fields)

### 1. Operation Data (6 fields)
- Fuel Gas Flow, Temperature
- Air Temperature
- O₂ Analyzer
- Stack Temperature
- Arch Temperature (BWT)

### 2. Fuel Gas Composition (16 fields)
- C1 (Methane) through C6+ (Hexane+)
- N₂, H₂, O₂/Argon
- CO, CO₂, H₂S

### 3. Trends (5 fields)
- Burner Pressure
- Draft Pressure
- Min/Max/Avg Skin/Coils Temperature

### 4. CEMS - Continuous Emission Monitoring (8 fields)
- Dust, SOₓ, NOₓ, CO Analyzers
- O₂ Analyzer (Dry)
- Flue Gas Flow, Pressure, Temperature

### 5. Constants (4 fields)
- Sea Level Pressure
- Relative Humidity
- Altitude
- Radiation Loss

## 📊 Output Results (406 Calculations)

### Key Performance Indicators (KPIs)
- **Thermal Efficiency**: % efficiency based on lower heating value
- **Fuel Efficiency**: % efficiency based on higher heating value
- **Excess Air**: % excess combustion air
- **GHG Rate**: Ton CO₂/h greenhouse gas emissions

### Detailed Sections
1. **Fuel Data**: Molecular weight, heating values, acid dewpoint
2. **Heater Performance**: Liberated heat, absorbed duty, radiant/convection duty
3. **Energy Balance**: Heat distribution breakdown
4. **Emissions**: GHG calculations, CEMS data analysis

## 🤖 AI Chatbot Features (Coming in Weeks 6-8)

### Visual Interactions (Unique Feature!)
The AI assistant will **visually** interact with the form:
- **Field Filling**: Character-by-character typing animation (50ms/char)
- **Cursor Movement**: Smooth cursor animation to target fields (500ms)
- **Button Clicking**: Visual click effect before actual click (200ms)

### Example Interaction
```
User: "Set fuel flow to 850 and stack temp to 240, then calculate"

AI: "I'll set those values for you. Watch as I fill the fields:
     • Fuel Gas Flow → 850 Nm³/h ✓
     • Stack Temperature → 240°C ✓
     • Clicking Calculate...

     [Fields visually fill, then calculate button animates]

     Results ready! Your thermal efficiency is 87.2%"
```

## 🧪 Testing Strategy

### Accuracy Testing (Target: 99.9%+)
- 20 test scenarios comparing JS vs Python outputs
- Tolerance: ±0.01% for all calculations
- All 406 formulas individually validated

### Cross-Browser Testing
- Chrome, Firefox, Safari, Edge
- Desktop + Mobile devices
- Fallback for older browsers

## 🚀 Deployment Plan

### Proof of Concept (Vercel - Free Tier)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Future Production
- Migrate to company servers
- Add authentication (company SSO)
- Self-host AI endpoint (optional)

## 📖 Development Timeline

| Week | Phase | Focus |
|------|-------|-------|
| **1** (Current) | Setup | Project foundation ✅ |
| **2-3** | Engine | Port 406 formulas 🔄 |
| **4-5** | UI | Beautiful interface 📅 |
| **6-8** | AI | Visual chatbot 📅 |
| **9** | Polish | Optimization 📅 |
| **10** | Testing | Validation 📅 |
| **11** | Deploy | Production 📅 |

## 📚 References

### Source Application
- **Streamlit App**: `/home/amsamms/projects/Heater_effeciency_streamlit/`
- **Python Model**: `heater_model.py` (406 formulas)
- **Excel Source**: `Heater Eff Ahmed Adel rev03.xlsx`

### Design Assets
- **Template**: Darkone Bootstrap 5 (Envato Elements)
- **Images**: Industrial heater/furnace imagery (Envato)

## 👨‍💻 Author

**Ahmed Mohamed Sabri**
- Email: ahmedsabri85@gmail.com
- GitHub: [@amsamms](https://github.com/amsamms)

## 📄 License

MIT License - This is a proof of concept project.

## 🔮 Future Enhancements

After POC success:
1. Multi-language support (Arabic, English)
2. Historical data tracking and trending
3. Comparison with design/baseline values
4. PDF report generation
5. Multiple heater configurations
6. Real-time data integration (SCADA/DCS)

---

**Status**: 🟡 Week 1 in progress (70% complete)
**Next Milestone**: Complete formula porting by Week 3
**Target**: "Prime Minister worthy" showcase by Week 11
