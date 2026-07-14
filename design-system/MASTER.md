# TaskHub Design System - MASTER.md

> **Product**: TaskHub — Arabic productivity/task management SaaS  
> **Product Type**: Productivity Tool (#16 in products.csv)  
> **Generated**: 2026-07-08  
> **Style**: Flat Design + Micro-interactions (from ui-reasoning.csv row #16)  
> **Landing Pattern**: Interactive Product Demo

---

## 1. Design Philosophy

**Primary Style**: Flat Design + Micro-interactions  
**Secondary Influence**: Minimalism, Soft UI Evolution  
**Vibe**: Clean, efficient, friendly, modern, approachable

We reject heavy shadows, gradients, and unnecessary decoration. Every element is 2D, flat, and purposeful. Hierarchy is established through typography scale, color blocking, and generous whitespace — never through shadows or elevation. Micro-interactions (150-200ms) provide tactile feedback and delight without slowing the user down.

**Decision Rules Applied (from ui-reasoning.csv #16)**:
- Keyboard shortcuts supported
- Clean + efficient typography
- Quick action animations (150ms)
- Task-focused interactions
- "Ease of use. Speed & efficiency focus."

---

## 2. Color Palette (from colors.csv #16 - Productivity Tool)

| Token | Hex | Usage |
|-------|-----|-------|
| `--primary` | `#0D9488` | Primary buttons, active states, brand accents |
| `--primary-hover` | `#0F766E` | Button hover |
| `--primary-light` | `#CCFBF1` | Badge backgrounds, subtle highlights |
| `--on-primary` | `#FFFFFF` | Text on primary |
| `--secondary` | `#14B8A6` | Secondary elements, icons |
| `--accent` | `#EA580C` | CTAs, important highlights |
| `--accent-hover` | `#C2410C` | Accent hover |
| `--background` | `#F0FDFA` | Page background |
| `--surface` | `#FFFFFF` | Cards, form backgrounds |
| `--foreground` | `#134E4A` | Primary text |
| `--text-secondary` | `#64748B` | Secondary text, labels |
| `--muted` | `#E8F1F4` | Muted backgrounds |
| `--border` | `#99F6E4` | Borders, dividers |
| `--destructive` | `#DC2626` | Delete, error states |
| `--success` | `#059669` | Success states |

---

## 3. Typography

**Font Pairing (from typography.csv)**: Plus Jakarta Sans (single family, similar to "Friendly SaaS" #13)

**CSS Import**:
```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
```

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Hero | 48-56px | 800 | 1.1 | Main headline |
| H1 | 36-42px | 700 | 1.2 | Section titles |
| H2 | 24-28px | 600 | 1.3 | Card titles |
| Body | 16-18px | 400 | 1.6 | Paragraphs |
| Caption | 14px | 500 | 1.4 | Labels, metadata |
| Small | 12px | 500 | 1.4 | Legal, fine print |

**Arabic Fallback**: Segoe UI, Tahoma, Noto Naskh Arabic, sans-serif

---

## 4. Spacing Scale (4pt base)

| Token | Value | Usage |
|-------|-------|-------|
| 4px | Tight | Inline gap |
| 8px | Compact | Icon-text |
| 12px | Standard inner | Card inner elements |
| 16px | Standard gap | Grid gap, padding |
| 20px | Card padding | Cards |
| 24px | Section inner | Section padding |
| 32px | Small section | Section gap |
| 48px | Section | Section separation |
| 64px | Large section | Major section |
| 80px | Hero vertical | Hero padding |
| 96px | Very large | Major segment |

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 6px | Tags, small chips |
| `--radius-md` | 12px | Cards, inputs |
| `--radius-lg` | 16px | Large cards, modals |
| `--radius-pill` | 9999px | Buttons, badges |

---

## 6. Shadows & Effects

Flat Design minimizes shadows:

- **Cards (default)**: No shadow, 1px border
- **Cards (hover)**: `box-shadow: 0 2px 8px rgba(13, 148, 136, 0.12)`
- **Primary CTA**: `box-shadow: 0 4px 14px rgba(234, 88, 12, 0.25)`
- **Hover transitions**: 150-200ms ease
- **Button press**: Scale 0.97
- **Card hover**: Translate Y -4px

---

## 7. Layout Pattern (from landing.csv)

**Pattern**: Interactive Product Demo (#25) — Product mockup, feature breakdown, demo CTA

**Section Order**:
1. Hero with product mockup (two-column on desktop, stacks on mobile)
2. Feature grid (3 cards)
3. Contact section
4. Footer

**Container**: Max-width 1200px, centered, 20px horizontal padding

---

## 8. Component Guidelines

### Buttons
- Height: 48-56px (touch-friendly, ≥44px minimum)
- Primary (CTA): `bg-[#EA580C] text-white` with shadow
- Secondary: `bg-white border-2 border-[#99F6E4] text-[#134E4A]`
- Hover: Color shift, 150ms ease
- Active: scale(0.97)
- Border radius: 9999px (pill) or 12px

### Cards
- Background: white
- Border: 1px solid `var(--border)`
- Border radius: 12px
- Padding: 28-32px
- Hover: translateY(-4px), subtle primary shadow

### Inputs
- Height: 48-56px
- Border: 1px solid `var(--border)`
- Border radius: 8px
- Focus: Border color `var(--primary)`, ring 3px `rgba(13, 148, 136, 0.15)`

---

## 9. Micro-interactions

| Element | Interaction | Duration | Easing |
|---------|-------------|----------|--------|
| Button press | Scale 0.97 | 150ms | ease-out |
| Card hover | TranslateY -4px | 200ms | ease |
| Input focus | Border + ring | 150ms | ease |
| Feature icon | Scale 1.05 on hover | 200ms | ease-out |

---

## 10. Anti-Patterns (AVOID)

- ❌ Emojis as structural icons → Use SVGs
- ❌ Heavy shadows or elevation
- ❌ Gradients on buttons or backgrounds
- ❌ Animations > 300ms
- ❌ Text < 14px for body
- ❌ Placeholder-only labels on inputs
- ❌ Color-only indicators (add icon/text)
- ❌ Horizontal scroll on mobile
- ❌ Disabled zoom (never set user-scalable=no)
