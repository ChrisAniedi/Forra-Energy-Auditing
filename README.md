# Forra Energy — Solar Audit Platform

A production-ready Next.js 14 application for solar system sizing and lead generation. Built for Nigerian homes, offices, churches, hospitals, and businesses.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| State | React hooks (no external state library) |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — Inter font, metadata, viewport
│   ├── page.tsx            # Main page — orchestrates all sections
│   └── globals.css         # Tailwind base + custom overrides
│
├── components/
│   ├── ui/                 # Shared primitives (Button, Card, Input, Select, Pill…)
│   ├── layout/
│   │   └── Nav.tsx         # Sticky navigation bar
│   ├── hero/
│   │   └── Hero.tsx        # Dark green hero section with sample result cards
│   ├── audit/
│   │   ├── AuditForm.tsx   # Location, spend, system config form
│   │   ├── ApplianceBuilder.tsx  # Search + select + custom + general load
│   │   ├── LeadModal.tsx   # Lead capture overlay
│   │   └── PlaceholderPanel.tsx  # Right-column empty state
│   └── results/
│       └── ResultsPanel.tsx  # Full results: rec, insights, costs, savings, financing
│
├── data/
│   ├── appliances.ts       # 50+ appliance definitions + property presets
│   └── nigeria.ts          # PSH by state, state list, property types
│
├── hooks/
│   └── useAudit.ts         # All audit state — appliances, config, results
│
├── lib/
│   ├── engine.ts           # Solar engineering calculations (inverter, battery, panels)
│   └── utils.ts            # cn(), fmt(), fmtNaira(), generateId()
│
└── types/
    └── index.ts            # All TypeScript interfaces and types
```

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npm run type-check

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Engineering Formulas (from engine.ts)

### Inverter Sizing
```
kVA = totalWatts / 0.8 / 1000
→ rounded up to standard sizes: [1.5, 2, 3, 3.5, 5, 7.5, 10, 15, 20] kVA
```

### Battery Sizing
```
Backup hours = max(12, 24 - gridHoursPerDay)   [Hybrid]
Backup hours = 36                               [Off-grid]
battKWh = (dailyWh × backupHours/24) / DoD / inverterEfficiency / 1000
```

| Chemistry | DoD |
|---|---|
| Lithium | 85% |
| GEL | 50% |
| Tubular | 50% |

### Panel Sizing
```
Auto panel wattage: ≤2kW → 400W, ≤4kW → 550W, ≤7kW → 600W, >7kW → 650W
numPanels = ceil(dailyWh / (PSH × 0.75) / panelWatts) + 2
```

### Battery Runtime
```
fullLoadRuntime = battUsableWh / totalWatts        (hours at peak simultaneous load)
avgLoadRuntime  = battUsableWh / (dailyWh / 24)   (hours at average draw)
```

## Key Features

- **50+ appliances** with Nigerian-relevant items (borehole pump, barbing clipper, church PA, etc.)
- **Custom appliance entry** — add any device not in the library
- **General / Misc. load** — catch-all buffer for uncounted consumption
- **Auto panel wattage selection** — based on system size, no user input needed
- **Grid hours → battery sizing** — less grid = more backup autonomy automatically
- **Runtime calculator** — shows battery duration at full load and average usage
- **AI-style insights** — staggered reveal with per-appliance analysis
- **Live preview** — shows key numbers before lead is captured
- **Lead modal** — captures name, email, phone before unlocking full report
- **Financing calculator** — sliding down payment + period selector

## Extending

### Add a new appliance
Edit `src/data/appliances.ts` and add to the `APPLIANCES` array:
```ts
{ id: 'my-device', name: 'My Device', icon: '🔌', watts: 120, category: 'Work', defaultHours: 8 },
```

### Add a new property preset
Edit `PROPERTY_PRESETS` in `src/data/appliances.ts`:
```ts
MyPropertyType: ['led18', 'fanceil', 'tv32', 'router'],
```

### Update cost estimates
Edit the cost functions in `src/lib/engine.ts`:
- `inverterCost()` — per kVA tier
- `BATTERY_COST_PER_KWH` — per chemistry
- `panelUnitCost()` — per wattage threshold

## Environment Variables

No environment variables required for core functionality.

For future integrations (CRM, email, PDF generation):
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=2348000000000
NEXT_PUBLIC_COMPANY_PHONE=+2348000000000
SMTP_HOST=...
SMTP_FROM=audit@forra.energy
```

## Deployment

Deploy to Vercel (recommended for Next.js):

```bash
vercel deploy
```

Or build and serve:
```bash
npm run build
npm start
```

---

Built for **Forra Energy** · audit.forra.energy
