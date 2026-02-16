## Workflow Orchestration

### 1. Plan Mode Default
- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately – don't keep pushing
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy
- Use subagents liberally to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop
- After ANY correction from the user: update `tasks/lessons.md` with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for relevant project

### 4. Verification Before Done
- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)
- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes – don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing
- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests – then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how

## Task Management

1. **Plan First**: Write plan to `tasks/todo.md` with checkable items
2. **Verify Plan**: Check in before starting implementation
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level summary at each step
5. **Document Results**: Add review section to `tasks/todo.md`
6. **Capture Lessons**: Update `tasks/lessons.md` after corrections

## Project: Mirakan — Kids Clothing & Costume Rental Website

### Business Overview
- **Brand Name**: Mirakan
- **Business**: Clothing and costume rentals for kids
- **Target Audience**: Parents (primarily mothers) shopping for their children
- **Goal**: Fully self-service — customers should NOT need to call or visit. Everything happens online: browse → measure → select size → choose shipping → rent → return.

### Core User Flow
1. Customer browses catalog of kids costumes/clothes
2. Customer selects an item and views details (photos, description, rental price, available sizes)
3. Customer uses the **Measurement Guide** to determine the correct size for their child
4. Customer selects rental duration and adds to cart
5. Customer chooses **Delivery Option**: Home Delivery (paid) or Store Pickup (free)
6. Customer chooses **Return Option**: Courier Return (paid) or Store Drop-off (free)
7. Customer completes checkout and payment
8. Item is delivered/picked up → used → returned

### Measurement Guide System
- Dedicated measurement guide for each body part: **Arms, Legs, Waist, Shoulder, Chest, Height, Hip**
- Visual diagrams showing exactly where to measure on the child's body
- Size chart mapping measurements (in cm/inches) to clothing sizes (S, M, L, XL or age-based)
- Each product page links to the relevant measurement guide
- Goal: eliminate size confusion so customers never need to contact support

### Shipping & Returns
- **Delivery Options**: Home Delivery (chargeable, based on location) | Store Pickup (free)
- **Return Options**: Courier Return (chargeable) | Store Drop-off (free)
- Rental period clearly stated on each product
- Late return policy should be visible

### Color Palette ("Joyful Trust" — Pastel & Playful)
| Role | Color | Hex |
|------|-------|-----|
| Primary / Header / Background | Soft Sky Blue | #81D4FA |
| CTA Buttons ("Rent Now") | Sunny Yellow | #FFEB3B |
| Secondary / Highlights | Fresh Mint Green | #A8E6CF |
| Neutral Background | Warm Off-White | #F9F7F2 |
| Neutral Borders/Dividers | Light Gray | #EDEDED |
| Fun Pop / Accent | Soft Coral/Pink | #FF9AA2 |

**Application Rules**:
- Header/Navigation: Sky Blue (#81D4FA) for trust
- CTA Buttons: Bright Yellow (#FFEB3B) for urgency/joy
- Product cards/sections: Mint Green (#A8E6CF) highlights on white (#F9F7F2) backgrounds
- Hero sections: Large kid-friendly imagery + playful yellow text
- Overall tone: Pastel, soft, warm — conveys innocence, safety, fun

### Design Principles
- Mobile-first — parents shop on phones
- Playful but trustworthy — fun for kids, reassuring for parents
- Clean product photography on white/light backgrounds so outfits pop
- Simple navigation — minimal clicks to rent
- Accessibility: legible fonts, good contrast on buttons, touch-friendly targets

## Tech Stack
- **Framework**: Next.js (App Router) with TypeScript
- **UI**: React + Tailwind CSS v4
- **Database**: Supabase (PostgreSQL + Auth + Storage)
- **Deployment**: Vercel (recommended for Next.js)
- **Package Manager**: npm or pnpm

## Core Principles

- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.
