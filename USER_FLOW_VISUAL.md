# 🎨 Intermediate Level - Visual User Flow

## Complete Navigation Map

```
┌─────────────────────────────────────────────────────────────────┐
│                         🏠 HOME PAGE                            │
│                  "Start Practice" Button                        │
└────────────────────────┬────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                    📚 PRACTICE LEVELS                           │
│  ┌──────────┐   ┌──────────┐   ┌──────────┐                  │
│  │  BASIC   │   │INTERMEDIATE│  │ ADVANCED │                  │
│  │    ✓     │   │     ✓     │  │ (Coming) │                  │
│  └──────────┘   └─────┬──────┘  └──────────┘                  │
└────────────────────────┼────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│              🎯 INTERMEDIATE OPTIONS                            │
│  ┌─────────────────┐  ┌─────────────────┐  ┌───────────────┐ │
│  │   MIXED KEY     │  │   PARAGRAPH     │  │     WPM       │ │
│  │ COMBINATIONS    │  │    PRACTICE     │  │     TEST      │ │
│  │   (Keyboard)    │  │   (FileText)    │  │   (Clock)     │ │
│  └────────┬────────┘  └────────┬────────┘  └───────┬───────┘ │
└───────────┼────────────────────┼────────────────────┼──────────┘
            ↓                    ↓                    ↓
            │                    │                    │
            │                    │                    │
┌───────────┴────────┐  ┌────────┴────────┐  ┌───────┴──────────┐
│                    │  │                 │  │                  │
│  MIXED KEY OPTIONS │  │  WORD COUNT     │  │  TIME LIMIT      │
│                    │  │     SETUP       │  │     SETUP        │
│  ┌──────────────┐ │  │                 │  │                  │
│  │ 🔤 abc       │ │  │  Select Words:  │  │  Select Time:    │
│  │ Small Letters│ │  │  ┌────┐         │  │  ┌────┐          │
│  └──────┬───────┘ │  │  │ 50 │ 100    │  │  │ 1m │ 2m      │
│  ┌──────────────┐ │  │  │150 │ 200    │  │  │ 3m │ 5m      │
│  │ 🔠 ABC       │ │  │  │300 │ 500    │  │  │10m │ 15m     │
│  │Capital Letters│ │  │  └────┘         │  │  └────┘          │
│  └──────┬───────┘ │  │                 │  │                  │
│  ┌──────────────┐ │  │  [Generate]     │  │  [Start Test]    │
│  │ 🔡 AaBb      │ │  │                 │  │                  │
│  │ Mixed Letters│ │  │                 │  │                  │
│  └──────┬───────┘ │  │                 │  │                  │
└─────────┼─────────┘  └────────┬────────┘  └────────┬─────────┘
          ↓                     ↓                     ↓
          └─────────────────────┼─────────────────────┘
                                ↓
                    ┌────────────────────────┐
                    │   PRACTICE SESSION     │
                    └────────────────────────┘

╔═════════════════════════════════════════════════════════════════╗
║                    📝 PRACTICE SESSION SCREEN                   ║
╠═════════════════════════════════════════════════════════════════╣
║  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐              ║
║  │  TIMER  │ │ACCURACY │ │PROGRESS │ │ ERRORS  │  ← Stats     ║
║  │ 00:00   │ │ 100.0%  │ │   0%    │ │    0    │              ║
║  └─────────┘ └─────────┘ └─────────┘ └─────────┘              ║
║                                                                 ║
║  ┌─────────────────────────────────────────────────────────┐   ║
║  │          🟠 PRACTICE TEXT DISPLAY (30%)               │   ║
║  │  ┌─────────────────────────────────────────────────┐  │   ║
║  │  │ abxyz qwert fghij klmno pqrst uvwxy...         │  │   ║
║  │  │ (Character-by-character highlighting)          │  │   ║
║  │  │ Green = Correct | Red = Error                  │  │   ║
║  │  └─────────────────────────────────────────────────┘  │   ║
║  └─────────────────────────────────────────────────────────┘   ║
║                                                                 ║
║  ┌─────────────────────────────────────────────────────────┐   ║
║  │                                                         │   ║
║  │          ⬛ TYPING INPUT AREA (60%)                    │   ║
║  │                                                         │   ║
║  │  Large text area with 4px black border                │   ║
║  │  Font: 2xl monospace                                  │   ║
║  │  Background: White (red on error)                     │   ║
║  │  Height: 400-450px minimum                            │   ║
║  │                                                         │   ║
║  │  [User types here...]                                 │   ║
║  │                                                         │   ║
║  └─────────────────────────────────────────────────────────┘   ║
║                                                                 ║
║              ┌──────────────┐    ┌──────────────┐              ║
║              │  🟢 START    │ or │  🔴 STOP     │              ║
║              └──────────────┘    └──────────────┘              ║
║                                                                 ║
║  ┌─────────────────────────────────────────────────────────┐   ║
║  │ 📝 INSTRUCTIONS                                        │   ║
║  │ • Click START to begin                                │   ║
║  │ • Type exactly as shown                               │   ║
║  │ • Green = correct, Red = error                        │   ║
║  │ • Complete to see results                             │   ║
║  └─────────────────────────────────────────────────────────┘   ║
╚═════════════════════════════════════════════════════════════════╝

                                ↓
                         (After completion)
                                ↓

╔═════════════════════════════════════════════════════════════════╗
║                    🏆 RESULTS PAGE                              ║
╠═════════════════════════════════════════════════════════════════╣
║                      Trophy Icon                                ║
║              "Congratulations on completing!"                   ║
║                                                                 ║
║  ┌─────────────────────────┐  ┌─────────────────────────┐     ║
║  │   ⏱️ TIME & SPEED        │  │   🎯 ACCURACY          │     ║
║  │                         │  │                         │     ║
║  │  Time: 02:30           │  │  Accuracy: 96.5%       │     ║
║  │  CPM/WPM: 245          │  │  Performance: ⭐ Great  │     ║
║  └─────────────────────────┘  └─────────────────────────┘     ║
║                                                                 ║
║  ┌───────────────────────────────────────────────────────┐     ║
║  │           📊 DETAILED STATISTICS                     │     ║
║  │  ┌─────────┐  ┌─────────┐  ┌─────────┐             │     ║
║  │  │  Total  │  │ Correct │  │ Errors  │             │     ║
║  │  │   450   │  │   434   │  │   16    │             │     ║
║  │  └─────────┘  └─────────┘  └─────────┘             │     ║
║  └───────────────────────────────────────────────────────┘     ║
║                                                                 ║
║  ┌───────────────────────────────────────────────────────┐     ║
║  │ 💡 TIPS FOR IMPROVEMENT                              │     ║
║  │ • Practice regularly                                 │     ║
║  │ • Focus on accuracy first                            │     ║
║  │ • Maintain proper posture                            │     ║
║  │ • Take regular breaks                                │     ║
║  └───────────────────────────────────────────────────────┘     ║
║                                                                 ║
║         ┌──────────────┐         ┌──────────────┐              ║
║         │  🔄 TRY AGAIN │         │  🏠 HOME     │              ║
║         └──────────────┘         └──────────────┘              ║
╚═════════════════════════════════════════════════════════════════╝
```

---

## 🎨 Color Palette

### Background Gradients
```css
Main Background:     from-blue-50 to-indigo-100
Orange Practice Box: from-orange-400 to-orange-500
Blue Card:          from-blue-500 to-blue-600
Green Card:         from-green-500 to-green-600
Purple Card:        from-purple-500 to-purple-600
Red Card:           from-red-500 to-red-600
```

### Text Colors
```css
Headings:    text-indigo-900
Body:        text-gray-600 / text-gray-700
Success:     text-green-600
Error:       text-red-600
Warning:     text-orange-600
```

### Buttons
```css
Start Button:  bg-green-600 hover:bg-green-700
Stop Button:   bg-red-600 hover:bg-red-700
Primary:       bg-blue-600 hover:bg-blue-700
Secondary:     bg-purple-600 hover:bg-purple-700
Outline:       variant="outline" with border
```

---

## 📐 Layout Proportions

```
┌─────────────────────────────────────┐
│ Header (10% screen)                 │  Auto height
├─────────────────────────────────────┤
│ Stats Cards (15% screen)            │  Auto height (responsive grid)
├─────────────────────────────────────┤
│ Practice Text Display (30% target)  │  Max 200-250px, scrollable
├─────────────────────────────────────┤
│ Typing Input Area (60% target)      │  Min 400-450px
├─────────────────────────────────────┤
│ Control Buttons (Auto)              │  Auto height
├─────────────────────────────────────┤
│ Instructions Card (Auto)            │  Auto height
└─────────────────────────────────────┘
```

---

## 🔄 State Flow Diagram

```
┌──────────────┐
│ Initial Load │
└──────┬───────┘
       ↓
┌──────────────────┐
│ appState: 'home' │
└──────┬───────────┘
       ↓ (Click "Start Practice")
┌───────────────────┐
│ appState: 'levels'│
└──────┬────────────┘
       ↓ (Click "Intermediate")
┌─────────────────────────────┐
│ appState: 'intermediate-    │
│          options'           │
└──────┬──────────────────────┘
       ↓ (Click "Mixed Keys")
┌─────────────────────────────┐
│ appState: 'mixed-key-       │
│          options'           │
└──────┬──────────────────────┘
       ↓ (Select letter type)
       ↓ (Store in selectedLetterType)
┌─────────────────────────────┐
│ appState: 'mixed-keys'      │
│ + letterType prop           │
└──────┬──────────────────────┘
       ↓ (Complete practice)
       ↓ (Store results)
┌─────────────────────────────┐
│ appState: 'intermediate-    │
│          results'           │
└──────┬──────────────────────┘
       ↓ (Try Again / Home)
       └─→ Back to appropriate state
```

---

## 📊 Data Flow

### Mixed Key Combinations

```javascript
User Selection (letterType)
    ↓
generateRandomText(500, letterType)
    ↓
Practice Text: 500 characters
    ↓
User Types → Real-time Validation
    ↓
Track Statistics:
  - totalKeystrokes
  - correctKeystrokes
  - errorCount (on state transition)
  - timeElapsed
    ↓
Calculate Results:
  - accuracy = (correct / total) × 100
  - cpm = (correct / seconds) × 60
    ↓
MixedKeyResults Object
    ↓
IntermediateResults Component
```

### Paragraph Practice

```javascript
User Input (wordCount: 10-500)
    ↓
generateParagraph(wordCount)
    ↓
Practice Text: Dynamic paragraph
    ↓
User Types → Real-time Validation
    ↓
Track Statistics
    ↓
Calculate Results:
  - wpm = (correct chars ÷ 5) ÷ minutes
    ↓
ParagraphResults Object
    ↓
IntermediateResults Component
```

### WPM Test

```javascript
User Input (timeLimit: 1-60 minutes)
    ↓
Fixed 100-word paragraph
    ↓
Start Countdown Timer
    ↓
User Types → Real-time Validation
    ↓
Track Statistics
    ↓
Time Up or Completion
    ↓
Calculate Results:
  - totalWords = total chars ÷ 5
  - correctWords = correct chars ÷ 5
  - rawWpm = totalWords ÷ minutes
  - netWpm = correctWords ÷ minutes
    ↓
WPMResults Object
    ↓
IntermediateResults Component
```

---

## 🎯 Key Features Matrix

| Feature | Mixed Keys | Paragraph | WPM |
|---------|-----------|-----------|-----|
| **Setup Screen** | ✅ Letter type | ✅ Word count | ✅ Time limit |
| **Text Generation** | Random letters | Dynamic sentences | Fixed 100 words |
| **Text Length** | 500 chars | Variable | ~600 chars |
| **Timer Type** | Count up | Count up | Count down |
| **Speed Metric** | CPM | WPM | Net & Raw WPM |
| **Completion** | Manual stop | Manual stop | Auto (time up) |
| **Sub-options** | 3 types | Presets available | Presets available |
| **Copy-Paste** | Disabled | Disabled | Disabled |
| **Error Counting** | On transition | On transition | On transition |
| **Real-time Stats** | ✅ | ✅ | ✅ |
| **Character Highlighting** | ✅ | ✅ | ✅ |

---

## 🚦 Navigation Controls

### Every Screen Has:
- ✅ **Back Button** (top right) - Go to previous screen
- ✅ **Title/Header** (top left) - Current location indicator

### Practice Screens Have:
- ✅ **START Button** - Begin practice session
- ✅ **STOP Button** - End and show results (only when started)

### Results Screen Has:
- ✅ **Try Again Button** - Restart same practice type
- ✅ **Home Button** - Return to home page

---

## 📱 Responsive Breakpoints

### Desktop (md: ≥768px)
```css
Stats Grid:     4 columns
Result Cards:   2 columns side-by-side
Options Grid:   3 columns
```

### Tablet (sm-md: 640-767px)
```css
Stats Grid:     2 columns
Result Cards:   2 columns
Options Grid:   2 columns
```

### Mobile (<640px)
```css
Stats Grid:     2 columns
Result Cards:   1 column stacked
Options Grid:   1 column stacked
Font sizes:     Reduced
Padding:        Reduced
```

---

## ⚡ Performance Optimizations

1. **Text Generation**: Pre-computed on component mount
2. **Timer**: Uses `Date.now()` for accuracy
3. **State Updates**: Batched where possible
4. **Component Cleanup**: Timer cleanup in useEffect
5. **Conditional Rendering**: Only active component rendered
6. **Prevent Re-renders**: Memoized text generation

---

## 🎓 Educational Flow

### Recommended Learning Path

```
BEGINNER
   ↓
Mixed Keys → Small Letters (a-z)
   ↓
Mixed Keys → Capital Letters (A-Z)
   ↓
Mixed Keys → Mixed Letters (a-z, A-Z)
   ↓
INTERMEDIATE
   ↓
Paragraph → 50 words
   ↓
Paragraph → 100 words
   ↓
Paragraph → 200+ words
   ↓
ADVANCED
   ↓
WPM Test → 1 minute
   ↓
WPM Test → 3 minutes
   ↓
WPM Test → 5+ minutes
```

---

## 🏆 Success Metrics

### Performance Levels

```
🌟 EXCELLENT   (≥98%)  - Professional level
⭐ GREAT       (≥95%)  - Advanced typist
👍 GOOD        (≥90%)  - Intermediate skill
💪 FAIR        (≥80%)  - Developing skill
📚 NEEDS PRACTICE (<80%) - Keep practicing
```

### Speed Benchmarks (WPM)

```
<20 WPM   - Beginner
20-40 WPM - Intermediate
40-60 WPM - Advanced
60-80 WPM - Expert
80+ WPM   - Professional
```

---

This visual guide provides a complete overview of the Intermediate level implementation! 🎉
