# FoodSaver AI - Campus Food Waste Intelligence System

## 1M1B × IBM SkillsBuild AI for Sustainability Virtual Internship
### In Collaboration with AICTE

---

## 📋 PROJECT OVERVIEW

| Field | Details |
|-------|---------|
| **Project Title** | FoodSaver AI - Campus Food Waste Intelligence System |
| **Student Name** | Surya |
| **Program** | 1M1B IBM SkillsBuild AI for Sustainability Virtual Internship |
| **Primary SDG** | SDG 12: Responsible Consumption and Production |
| **Secondary SDGs** | SDG 2 (Zero Hunger), SDG 13 (Climate Action) |

---

## 🎯 PROBLEM STATEMENT

> **"How might we use AI to predict daily food demand and optimize meal preparation so that campus canteens can reduce food waste by 30-40% and become more sustainable?"**

---

## 🌍 SDG ALIGNMENT

### Primary: SDG 12 - Responsible Consumption and Production

**Target 12.3**: By 2030, halve per capita global food waste at the retail and consumer levels and reduce food losses along production and supply chains.

**Target 12.8**: By 2030, ensure that people everywhere have the relevant information and awareness for sustainable development and lifestyles in harmony with nature.

### How FoodSaver AI Contributes:
- Reduces food waste at campus canteens through AI-powered demand prediction
- Creates awareness about food waste among students through visualized data
- Promotes responsible consumption patterns through feedback mechanisms
- Provides measurable sustainability metrics for institutional reporting

---

## 🔍 DESIGN THINKING APPROACH

### 1️⃣ EMPATHIZE

#### Who is Affected?

**Canteen Staff**
- Uncertain about daily demand
- Pressure to avoid both shortages and waste
- No data-driven tools available
- Burden of waste disposal

**Students**
- Inconsistent food availability
- Limited menu variety
- No mechanism to provide feedback
- Lack of awareness about waste impact

**Administration**
- Rising operational costs
- Sustainability targets to meet
- Reputation concerns
- Compliance requirements

**Environment**
- Methane emissions from food in landfills
- Wasted water used in food production
- Carbon footprint from waste
- Resource depletion

#### Why Does the Problem Continue?
- Lack of affordable, simple technology solutions
- Traditional "better safe than sorry" approach leading to overproduction
- No real-time data on attendance patterns
- Disconnect between preparation and consumption

---

### 2️⃣ DEFINE

#### The Core Problem
Campus canteens prepare food based on guesswork, leading to:
- **25-35% daily food waste** (industry average)
- **Financial losses** of ₹2-5 lakhs annually per canteen
- **Environmental harm** through landfill emissions
- **Missed opportunity** to feed the needy

#### Target Users
1. **Primary**: Canteen Managers and Kitchen Staff
2. **Secondary**: Students (for feedback and meal planning)
3. **Tertiary**: Campus Administrators and Sustainability Officers

#### Current Gaps
| Gap | Impact |
|-----|--------|
| Guesswork-based planning | 25%+ overproduction |
| No real-time attendance data | Mismatch with actual demand |
| Static menus | Ignores preference patterns |
| No feedback loop | Repeated mistakes |

---

### 3️⃣ IDEATE

#### AI-Powered Solution: FoodSaver AI

A comprehensive platform that:
1. **Predicts** daily food demand using historical patterns
2. **Adapts** to events, weather, and attendance changes
3. **Recommends** optimal preparation quantities
4. **Tracks** waste and provides actionable insights
5. **Engages** students in sustainability efforts

#### Why AI is Necessary (Not Just Convenient)

| Reason | Explanation |
|--------|-------------|
| **Pattern Recognition** | AI identifies complex patterns humans cannot manually detect |
| **Multi-Variable Processing** | Simultaneously considers attendance, weather, events, preferences |
| **Continuous Learning** | Improves predictions based on actual outcomes |
| **Real-Time Adaptation** | Responds instantly to changes |
| **Scalability** | Works across multiple canteens without linear cost increase |

---

### 4️⃣ PROTOTYPE

#### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     FoodSaver AI Platform                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │  Data Layer  │ → │  AI Engine   │ → │   Output     │        │
│  │              │    │              │    │   Layer     │        │
│  ├──────────────┤    ├──────────────┤    ├──────────────┤       │
│  │ • Attendance │    │ • Prediction │    │ • Dashboard  │       │
│  │ • Weather    │    │ • Analysis   │    │ • Alerts    │        │
│  │ • Events     │    │ • Learning   │    │ • Reports   │        │
│  │ • History    │    │              │    │             │        │
│  └──────────────┘    └──────────────┘    └──────────────┘       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### Workflow

**Step 1: Data Collection**
- Historical consumption records
- Daily attendance data
- Campus event calendar
- Weather forecasts
- Menu item popularity

**Step 2: Data Processing**
- Clean and normalize data
- Feature engineering
- Time-series alignment
- Correlation analysis

**Step 3: AI Prediction**
- Time-series forecasting
- Demand classification
- Pattern recognition
- Anomaly detection

**Step 4: Recommendation Generation**
- Optimal portion sizes
- Menu suggestions
- Prep quantity alerts
- Waste risk warnings

**Step 5: Output & Feedback**
- Dashboard visualizations
- Staff notifications
- Waste tracking
- Continuous improvement

---

## 🤖 AI SOLUTION DETAILS

### AI Approaches Used

#### 1. Prompt Engineering
Natural language interface for staff queries:
```
Example: "What should I prepare for tomorrow's lunch?"

AI Response: "Based on historical data, tomorrow is Monday with 
expected attendance of 850 students. Weather forecast shows sunny 
conditions. Recommend preparing:
- Rice: 40 kg (confidence: 89%)
- Dal: 32 kg (confidence: 85%)
- Vegetable Curry: 36 kg (confidence: 82%)"
```

#### 2. RAG (Retrieval-Augmented Generation)
```
Pipeline:
1. Query → Vector search in consumption database
2. Retrieve similar days' patterns
3. Augment prediction with historical context
4. Generate specific, data-grounded recommendation
```

#### 3. Agent-Based Workflow
```
Agents:
• Weather Agent → Monitors weather forecasts
• Event Agent → Tracks calendar changes
• Demand Agent → Predicts consumption
• Alert Agent → Notifies staff of actions needed
```

### Sample Input/Output

**Input:**
```json
{
  "date": "2026-01-20",
  "day": "Monday",
  "expected_attendance": 850,
  "weather": "Sunny, 28°C",
  "events": ["None"],
  "menu": ["Rice", "Dal", "Vegetable Curry", "Curd"]
}
```

**Output:**
```json
{
  "predictions": {
    "rice": { "quantity": 40, "unit": "kg", "confidence": 0.89 },
    "dal": { "quantity": 32, "unit": "kg", "confidence": 0.85 },
    "curry": { "quantity": 36, "unit": "kg", "confidence": 0.82 },
    "curd": { "quantity": 25, "unit": "kg", "confidence": 0.78 }
  },
  "insights": [
    "Monday typically shows 8% lower consumption than average",
    "Sunny weather correlates with +5% curd demand"
  ],
  "waste_risk": "Low",
  "estimated_savings": "₹450"
}
```

---

### 5️⃣ TEST & REFINE

#### Testing Phases

| Phase | Duration | Activities |
|-------|----------|------------|
| Pilot | 4 weeks | Deploy in one canteen, compare predictions vs actual |
| Feedback | 2 weeks | Collect staff feedback on usability |
| Refinement | 2 weeks | Retrain models, adjust for local patterns |
| Scale | Ongoing | Expand to additional canteens |

#### Potential Refinements
- Simpler mobile interface for non-tech-savvy staff
- WhatsApp/SMS notifications
- Regional language support
- Manual override options for experienced staff

---

## 🛡️ RESPONSIBLE AI CONSIDERATIONS

### ⚖️ Fairness
- Predictions don't favor/disfavor any dietary preferences
- Equal consideration for vegetarian and non-vegetarian items
- No discrimination based on student demographics
- Regular bias audits on prediction models

### 🔍 Transparency
- Every prediction includes reasoning ("why" explanations)
- Confidence scores shown for all recommendations
- Data sources clearly attributed
- Staff can query "why this recommendation?"

### 🛡️ Ethics
- System supports staff decisions, never replaces them
- No manipulative nudges or pressure tactics
- Human override always available
- Focus on waste reduction, not cost-cutting at quality expense

### 🔒 Privacy
- No individual student tracking or profiling
- Only aggregate attendance data used
- Feedback is anonymous and voluntary
- Data stored locally, no third-party sharing

---

## 📊 EXPECTED IMPACT

### Environmental Impact
| Metric | Expected Change |
|--------|-----------------|
| Food waste reduction | 30-40% |
| CO₂ emissions saved | 15 tons/year |
| Water saved | 50,000 liters/year |
| Landfill contribution | 25% reduction |

### Social Impact
| Area | Benefit |
|------|---------|
| Food availability | Better consistency and quality |
| Awareness | Increased sustainability consciousness |
| Staff empowerment | Data-driven decision tools |
| Community engagement | Student feedback mechanisms |

### Economic Impact
| Metric | Projected Value |
|--------|-----------------|
| Annual cost savings | ₹3-5 lakhs per canteen |
| Procurement efficiency | 20% improvement |
| ROI timeline | 6 months |

---

## 🌱 IMPACT STATEMENT

### What Changes If This Solution Is Implemented?

**For the Campus:**
The campus becomes a role model for sustainable operations. Canteens operate efficiently with data-driven decisions, students actively participate in sustainability efforts, and the institution demonstrates measurable progress toward SDG 12 targets.

**For the Community:**
The model can be replicated across educational institutions, corporate cafeterias, and community kitchens. It creates a template for responsible AI use in everyday sustainability challenges.

**For the Environment:**
Every kilogram of food saved means less methane in landfills, less water wasted in production, and reduced carbon footprint. Scaled across thousands of institutions, the impact becomes transformative.

### Who Benefits?
1. **Canteen Staff**: Better tools, less stress, reduced waste
2. **Students**: Consistent food availability, opportunity to contribute
3. **Administration**: Cost savings, sustainability metrics
4. **Environment**: Reduced waste, lower emissions
5. **Society**: Model for sustainable practices

### Why This Project Matters
Food waste is one of the most tractable sustainability problems. Unlike complex industrial emissions, it can be addressed at the community level with simple interventions. FoodSaver AI demonstrates that AI can be a powerful ally in sustainability—not through complex technology, but through thoughtful application of data and prediction to everyday problems.

---

## 📁 PROJECT FILES

```
AI_Sustainability_Internship_Project/
├── index.html          # Main web application
├── css/
│   └── style.css       # Complete styling
├── js/
│   └── app.js          # Application logic & AI demo
├── assets/
│   ├── favicon.svg     # Project icon
│   └── sdg12.svg       # SDG 12 icon
├── README.md           # This documentation
└── PROJECT_REPORT.md   # Detailed report
```

---

## 🎓 CONCLUSION

FoodSaver AI represents a practical, implementable solution to campus food waste that:

1. **Aligns with SDG 12** through measurable waste reduction
2. **Uses AI responsibly** with clear fairness and transparency measures
3. **Addresses real problems** faced by canteen staff and administrators
4. **Demonstrates feasibility** through a functional prototype
5. **Shows scalability** potential for broader implementation

This project showcases how Design Thinking combined with responsible AI can create meaningful sustainability impact at the community level.

---

**Submitted for:** 1M1B × IBM SkillsBuild AI for Sustainability Virtual Internship  
**Date:** January 2026  
**Student:** Surya
