# Signature Assets: Conceptual Wireframes

**AI Finance Weekly | Visual Grammar Framework**  
*Version 1.0 | Strategic Blueprint*

---

## Design Philosophy

These signature assets embody **clinical authority** over **design aesthetics**. Every visual decision reinforces AiFW's positioning as an intelligence platform, not a media publication. The visual grammar communicates:

- **Precision**: Structured, systematic evaluation
- **Authority**: Professional-grade analysis standards  
- **Efficiency**: Information-dense, scannable formats
- **Trust**: Consistent, verifiable quality markers

---

## Asset 1: FILTER Seal

### **Conceptual Wireframe**

```
┌─────────────────────┐
│   ╭─────────╮       │
│  ╱           ╲      │
│ ╱   FILTER    ╲     │ 
│╱      ✓        ╲    │
│╲    PASSED     ╱    │
│ ╲             ╱     │
│  ╲___________╱      │
│    [MM/DD/YY]       │
└─────────────────────┘
```

### **Semiotic Rationale**

**Shape: Hexagon**
- **Why**: Conveys structural integrity and systematic evaluation (6 gates = 6 sides)
- **Not Circle**: Circles suggest approval stamps; we need analytical rigor
- **Not Square**: Squares suggest official bureaucracy; we need intelligence precision

**Typography Hierarchy**:
- **FILTER**: Primary identifier, bold, centered
- **✓ PASSED**: Secondary confirmation, smaller weight
- **Date**: Temporal anchoring, smallest size, outside hex

**Color Logic** (conceptual):
- **Monoline construction**: Single weight line for hex outline
- **Minimal fill**: White/cream background for readability
- **Accent sparingly**: Signal red only for checkmark when HIGH signal strength

### **Functional Requirements**

**Placement Rules**:
- Newsletter: Top-right of each content block
- Website: Inline with article headline
- Mobile: Scaled proportionally, maintains legibility at 24px height
- Social: Watermark style, semi-transparent overlay

**Scale Relationships**:
- **Large** (Newsletter/Website): 60px height, full detail visible
- **Medium** (Mobile): 36px height, FILTER text legible
- **Small** (Social thumbnail): 24px height, hex shape + checkmark only

**Information Density**:
- All elements visible at medium scale
- Graceful degradation: date disappears first, then "PASSED" text
- Hex + checkmark remains recognizable at smallest scale

---

## Asset 2: Signal Strength Glyph

### **Conceptual Wireframe**

```
HIGH Signal:        MED Signal:         LOW Signal:
███                 ███                 ███
███                 ▓▓▓                 ░░░
███                 ▓▓▓                 ░░░
───────             ───────             ───────
 HIGH                 MED                 LOW
```

### **Semiotic Rationale**

**Bar Count: 3 (Not 5)**
- **Why**: Represents resource allocation urgency, not cellular signal strength
- **Logic**: HIGH = immediate budget impact, MED = quarter planning, LOW = monitoring
- **Visual Weight**: Chunkier bars suggest financial materiality vs. technical connectivity

**Fill Direction: Bottom-Up**
- **Why**: Foundation-first thinking (solid base = validated evidence)
- **Not Left-Right**: Avoids timeline metaphor; this is impact assessment
- **Progressive Fill**: Empty bars show "headroom" for uncertainty

**Baseline Element**:
- Thin horizontal line anchors all variations
- Suggests "business as usual" threshold
- Bars represent deviation above baseline

### **Functional Requirements**

**Label Integration**:
- Text always below glyph, never adjacent
- Font-weight matches content hierarchy (not decorative)
- HIGH/MED/LOW abbreviations for space constraints

**Context Sensitivity**:
- Newsletter: Full size with text labels
- Mobile: Icon only in tight layouts, tooltip text
- Email subject lines: Text abbreviation only [HIGH], [MED], [LOW]

**Animation Protocol**:
- Static in all applications (no pulsing, growing, fading)
- Instant state changes only
- Communicates calm precision, not excitement

---

## Asset 3: Opening Pulse™ Layout

### **Conceptual Wireframe**

```
┌─────────────────────────────────────────────────────┐
│ OPENING PULSE                    [Signal: HIGH] ███ │
│ ═══════════════════════════════════════════════════ │
│                                                     │
│ Signal detected: [Development headline]             │
│                                                     │
│ Implication: [Single sentence business impact]      │
│                                                     │
│ Action: [Specific next step with timeframe]         │
│                                                     │
│ ┌─────────────────────────────────────────────────┐ │
│ │ FILTER ✓ PASSED | Sources: [2 Primary, 1 Sec]  │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### **Semiotic Rationale**

**Layout Hierarchy**:
- **Header bar**: OPENING PULSE + Signal Strength aligned opposite
- **Content structure**: Signal/Implication/Action formula
- **Credential footer**: FILTER seal + source count

**Visual Weight Distribution**:
- **70% content**: The actual intelligence
- **20% header**: Section identification + urgency indicator  
- **10% credentials**: Trust markers without distraction

**Typography Rhythm**:
- **Signal detected**: Statement font, factual tone
- **Implication**: Emphasis font, analytical tone
- **Action**: Bold font, directive tone

### **Functional Requirements**

**Cross-Platform Adaptation**:
- **Newsletter**: Full layout with visual separators
- **Website**: Responsive, maintains proportions
- **Mobile**: Stacked vertically, preserves hierarchy
- **Social**: Content only, header/footer stripped

**Content Constraints**:
- Total word count: 120 words maximum
- Each section: 40 words maximum
- Action section: Must include timeframe
- Sources: Always disclosed, never "sources say"

**Scanning Optimization**:
- **5-second rule**: Key information extractable in 5 seconds
- **Progressive disclosure**: Header → content → credentials
- **Visual breaks**: White space between sections for cognitive processing

---

## Asset 4: Playbook Strip

### **Conceptual Wireframe**

```
┌─ WORKFLOW PLAYBOOK ─────────────────────────────────┐
│                                                     │
│ ● TRIGGER ──────→ ● INPUTS ──────→ ● MODEL          │
│   When this         What data       Which tool       │
│   happens...        you need...     to use...        │
│                                                     │
│                     ↓                               │
│                                                     │
│ ● CONTROLS ←────── ● KPI LIFT                       │
│   How to           What improvement                  │
│   validate...      to measure...                    │
│                                                     │
│ ┌─────────────────────────────────────────────────┐ │
│ │ Implementation time: [X] weeks | Risk: [Level]  │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### **Semiotic Rationale**

**Flow Direction: Circuit Logic**
- **Why**: Deterministic process, not creative workflow
- **Visual**: Node connections suggest systematic progression
- **Not Linear**: Return path (Controls → KPI) shows feedback loop

**Node Styling**:
- **Circles**: Equal weight for each component
- **Labels Below**: Functional description, not marketing language
- **Connecting Lines**: Solid (not dashed) for reliability

**Information Architecture**:
- **Primary path**: Trigger → Inputs → Model → KPI
- **Validation loop**: KPI → Controls → back to Inputs
- **Meta-data footer**: Implementation reality check

### **Functional Requirements**

**Space Efficiency**:
- **Maximum width**: 600px for email compatibility
- **Minimum width**: 320px for mobile without horizontal scroll
- **Vertical fallback**: Stacked list format for narrow screens

**Content Guidelines**:
- Each node: 10-15 words maximum
- Implementation time: Realistic estimate, not aspiration
- Risk level: HIGH/MED/LOW with specific concern
- Total playbook: 400-600 words including context

**User Journey Optimization**:
- **Scannable**: Node labels visible without reading body text
- **Actionable**: Each step includes concrete tool/process name
- **Realistic**: Timeline and risk assessment prevent false expectations

---

## Asset 5: Radar30 Format

### **Conceptual Wireframe**

```
┌─ 30-DAY RADAR ─────────────────────────────────────┐
│                                                    │
│     HIGH IMPACT ┌─────────┐                        │
│                 │    ●    │ [Item 1: 15 days]      │
│                 │         │                        │
│     MED IMPACT  │  ●   ●  │ [Item 2: 8 days]       │
│                 │         │ [Item 3: 22 days]      │
│     LOW IMPACT  │    ●    │ [Item 4: 30 days]      │
│                 └─────────┘                        │
│                 0   15   30                        │
│                   DAYS                             │
│                                                    │
│ Legend: ● = Development  ■ = Regulatory  ▲ = Risk  │
└────────────────────────────────────────────────────┘
```

### **Semiotic Rationale**

**Time Visualization: Linear Grid**
- **Why**: Finance professionals think in quarters/months, not circles
- **X-axis**: Days from now (0-30)
- **Y-axis**: Impact level (discretely categorized)
- **Plot points**: Development type + timeline + impact

**Visual Encoding**:
- **Shapes distinguish types**: Circle (development), square (regulatory), triangle (risk)
- **Position encodes timing**: Distance from left = days until relevance
- **Height encodes impact**: Vertical position = business materiality

**Information Density**:
- **Maximum 5 items**: Cognitive load management
- **Minimum detail**: Date + impact + brief description
- **Scanning priority**: HIGH impact items processed first

### **Functional Requirements**

**Update Frequency**:
- **Weekly refresh**: Items move left as time progresses
- **Rolling window**: New items enter at 30-day mark
- **Archive completed**: Items that occurred get documented for accuracy tracking

**Likelihood Integration**:
- **Color intensity**: Darker = higher likelihood
- **Not explicit percentages**: Avoid false precision
- **Qualitative confidence**: High/Med/Low likelihood indicators

**Cross-Reference System**:
- **Item numbering**: Links to detailed analysis when available
- **Source tagging**: Regulatory vs. vendor vs. market intelligence
- **Follow-up tracking**: Prediction accuracy measurement for credibility

---

## Implementation Priority

### **Phase 1: Essential (Week 1)**
1. **FILTER Seal**: Enables content credibility system
2. **Signal Strength Glyph**: Core content classification
3. **Opening Pulse Layout**: Newsletter anchor format

### **Phase 2: Enhancement (Week 2-3)**
4. **Playbook Strip**: Deep-dive content structure
5. **Radar30 Format**: Forward-looking intelligence

### **Phase 3: Refinement (Week 4+)**
- Cross-platform optimization
- User testing and iteration
- Performance measurement integration

---

## Brand Consistency Rules

### **Universal Principles**:
- **No decorative elements**: Every line serves information hierarchy
- **Monospace numbers**: Data precision visual cue
- **Consistent spacing**: 16px base grid for all layouts
- **Minimal color**: Signal red only for critical information

### **Typography Integration**:
- **Headers**: Same font system as main content
- **Labels**: Reduced weight, never italics
- **Data**: Monospace font for numbers, dates, percentages
- **Actions**: Bold weight for directive language

### **Responsive Behavior**:
- **Desktop**: Full detail, optimal scanning
- **Mobile**: Preserved hierarchy, simplified detail
- **Email**: Client-compatible fallbacks
- **Print**: Graceful degradation to text

---

## Success Metrics

### **Recognition Testing**:
- **5-second test**: Users identify asset purpose without labels
- **Brand association**: Assets feel consistent with AiFW positioning
- **Functional clarity**: Information hierarchy supports task completion

### **Usage Analytics**:
- **Engagement correlation**: Content with seals performs better
- **Completion rates**: Playbook strips drive implementation
- **Prediction accuracy**: Radar30 items measured for credibility

### **Brand Reinforcement**:
- **Memorability**: Assets become visual shorthand for AiFW quality
- **Differentiation**: Competitors cannot easily replicate semiotic system
- **Scalability**: System supports content volume growth without dilution

---

*These wireframes establish the visual grammar for AiFW's signature assets. Each design decision reinforces our positioning as the clinical, authoritative source for AI finance intelligence.*

**Next Phase**: Convert conceptual wireframes to functional specifications for design and development implementation.