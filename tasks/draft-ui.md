# Mirakan UI Specification

> Detailed handoff document for the Mirakan kids clothing & costume rental website.
> Covers every page layout, component, interaction, and design token needed to build or replicate the interface.

---

## Table of Contents

1. [Brand & Design System](#brand--design-system)
2. [Global Components](#global-components)
3. [Page 1: Home (/)](#page-1-home-)
4. [Page 2: Browse (/browse)](#page-2-browse-browse)
5. [Page 3: Product Detail (/product/slug)](#page-3-product-detail-productslug)
6. [Page 4: Size Guide (/size-guide)](#page-4-size-guide-size-guide)
7. [Page 5: Cart & Checkout (/cart)](#page-5-cart--checkout-cart)

---

## Brand & Design System

### Color Palette ("Joyful Trust")

| Role                  | Name             | Hex       | Usage                                          |
|-----------------------|------------------|-----------|-------------------------------------------------|
| Primary               | Soft Sky Blue    | `#81D4FA` | Header, navigation, active states, hero bg      |
| CTA / Action          | Sunny Yellow     | `#FFEB3B` | Primary buttons, price highlights, accents       |
| Secondary / Highlight | Fresh Mint Green | `#A8E6CF` | Success states, benefit cards, completed steps   |
| Neutral Background    | Warm Off-White   | `#F9F7F2` | Page backgrounds, card backgrounds               |
| Neutral Border        | Light Gray       | `#EDEDED` | Dividers, card borders, inactive elements        |
| Fun Pop / Accent      | Soft Coral/Pink  | `#FF9AA2` | Girls category coding, decorative accents        |

Darker variants of each color are used for hover states, text on colored backgrounds, and accessible contrast where needed (e.g., sky-dark for footer background, yellow-dark for button hover).

### Typography

| Role       | Font Family | Weights Used        | Notes                                    |
|------------|-------------|---------------------|------------------------------------------|
| Headings   | Nunito      | 700 (Bold), 800 (ExtraBold) | Rounded, playful, kid-friendly    |
| Body Text  | Inter       | 400 (Regular), 500 (Medium), 600 (SemiBold) | Clean, highly legible  |

Base font size: 16px. Line heights follow Tailwind defaults (1.5 for body, 1.2 for headings).

### Design Tokens

- **Border radius**: `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for hero sections and modals, `rounded-full` for pills and badges.
- **Shadows**: Soft, low-opacity shadows (`shadow-md` to `shadow-lg`). No hard drop shadows.
- **Spacing**: 4px base grid. Section padding typically 64px (py-16) vertical, 16-32px horizontal on mobile.
- **Transitions**: 200-300ms ease for hover states and interactive elements.
- **Approach**: Mobile-first responsive. Breakpoints follow Tailwind defaults (sm: 640px, md: 768px, lg: 1024px, xl: 1280px).

### Iconography

All icons sourced from **Lucide React**. Used at 20-24px for inline, 32-48px for feature cards. Icon color inherits from parent text color or uses palette colors directly.

---

## Global Components

### Header (Sticky)

```
+---------------------------------------------------------------+
| [Sparkles icon] Mirakan         Home  Browse  Size Guide  [Cart(count)] |
+---------------------------------------------------------------+
```

- **Position**: Sticky top, z-50.
- **Background**: Sky Blue (`#81D4FA`), white text.
- **Height**: ~64px.
- **Logo**: Lucide `Sparkles` icon + "Mirakan" in Nunito Bold. Clicking navigates to `/`.
- **Desktop Nav** (hidden below `md`): Horizontal links for Home, Browse, Size Guide. White text, underline or opacity change on hover.
- **Cart Icon**: Lucide `ShoppingBag`. Badge overlay showing item count in a small coral/yellow circle. Clicking navigates to `/cart`.
- **Mobile** (below `md`): Hamburger icon (`Menu`) replaces nav links. Cart icon remains visible.

### Mobile Navigation Drawer

- **Trigger**: Hamburger icon in header.
- **Behavior**: Slides in from the right. Overlay dims the page behind it (`bg-black/50`).
- **Content**: Vertical stack of nav links (Home, Browse, Size Guide) with generous tap targets (48px minimum height). Each link closes the drawer on tap.
- **Footer of Drawer**: "View Cart" CTA button (yellow background) pinned to the bottom of the drawer, showing current cart item count.
- **Close**: X icon in top-right corner of drawer, or tap on overlay.

### Footer

```
+---------------------------------------------------------------+
| Mirakan (logo)         | Quick Links      | Contact            |
| Dress up the fun...    | Home             | Email              |
|                        | Browse Costumes  | Phone              |
|                        | Size Guide       | Store Address      |
|                        | My Cart          |                    |
+---------------------------------------------------------------+
| (c) 2025 Mirakan. All rights reserved.                        |
+---------------------------------------------------------------+
```

- **Background**: Dark variant of Sky Blue (sky-dark, approximately `#0277BD` or similar dark blue).
- **Text**: White, with muted white (`text-white/70`) for secondary info.
- **Layout**: 3-column grid on desktop (`md`+), single column stacked on mobile.
- **Column 1**: Brand logo + tagline description.
- **Column 2**: Quick Links list (Home, Browse Costumes, Size Guide, My Cart).
- **Column 3**: Contact information (email, phone, store address).
- **Bottom Bar**: Full-width copyright line, smaller text, separated by a subtle top border.

### Loading / Skeleton States

Every page implements skeleton screens while data loads:
- Rectangular pulsing blocks (`animate-pulse`) matching the layout shape of actual content.
- Gray placeholder bars for text lines, rounded rectangles for images and cards.
- Skeleton components mirror the exact dimensions of their loaded counterparts to prevent layout shift.

### Error / 404 Page

- Centered vertically and horizontally on the page.
- Large Lucide icon (e.g., `AlertTriangle` for errors, `Search` for 404).
- Heading: "Page Not Found" or "Something went wrong".
- Body text: Brief explanation.
- Action button: "Go Home" or "Try Again" in yellow CTA style.

---

## Page 1: Home (/)

The landing page establishes the brand, communicates the rental process, and funnels users toward browsing or sizing.

### Section 1: Hero Banner

```
+---------------------------------------------------------------+
|                   (decorative blur circles)                    |
|                                                                |
|        Dress Up the Fun,                                       |
|            Not the Price!                                      |
|                                                                |
|   Rent adorable kids' costumes for any occasion.               |
|   Easy sizing, doorstep delivery, hassle-free returns.         |
|                                                                |
|     [Browse Costumes]   [Size Guide]                           |
|                                                                |
+---------------------------------------------------------------+
```

- **Background**: Full-width gradient from Sky Blue to a lighter sky variant. Covers approximately 60-70vh.
- **Decorative Elements**: 2-3 large, blurred circles (CSS blur + opacity) in mint, coral, and yellow, positioned absolutely behind the text for a playful, soft feel.
- **Heading**: "Dress Up the Fun, Not the Price!" in Nunito ExtraBold, large (text-4xl on mobile, text-6xl on desktop). "Not the Price!" portion highlighted in Sunny Yellow.
- **Subheading**: 1-2 lines in Inter Regular, white or off-white, max-width constrained for readability (~600px).
- **CTAs**: Two buttons side by side (stack on mobile).
  - "Browse Costumes" -- Yellow background, dark text, rounded-full, shadow. Links to `/browse`.
  - "Size Guide" -- White/transparent outlined button, white text. Links to `/size-guide`.
- **Spacing**: Generous padding (py-20 to py-32).

### Section 2: How It Works

```
+---------------------------------------------------------------+
|                     How It Works                               |
|                                                                |
|  [1. Browse    ] [2. Measure   ] [3. Rent     ] [4. Return   ]|
|  [   & Pick    ] [   & Size    ] [   & Enjoy   ] [ Hassle-Free]|
+---------------------------------------------------------------+
```

- **Background**: Off-White (`#F9F7F2`).
- **Section Heading**: "How It Works" centered, Nunito Bold, text-3xl.
- **Cards**: 4 cards in a horizontal row (grid: 4-col on lg, 2-col on sm, 1-col on mobile).
  - Each card:
    - **Step number**: Small numeral or badge at top.
    - **Icon**: Lucide icon (e.g., `Search`, `Ruler`, `PartyPopper`, `RotateCcw`) inside a colored circle (sky, yellow, mint, coral respectively), 48px.
    - **Title**: Short label (e.g., "Browse & Pick"), Nunito SemiBold.
    - **Description**: 1-2 sentences, Inter Regular, muted text.
  - Card style: White background, rounded-xl, shadow-md, padding 24px, centered content.

### Section 3: Featured Products

```
+---------------------------------------------------------------+
|                    Featured Costumes                           |
|                                                                |
|  [Product Card] [Product Card] [Product Card]                  |
|  [Product Card] [Product Card] [Product Card]                  |
|                                                                |
|              [View All Costumes ->]                             |
+---------------------------------------------------------------+
```

- **Background**: White or very light section.
- **Section Heading**: "Featured Costumes" centered.
- **Grid**: 3 columns on md+, 2 on sm, 1 on mobile. 6 product cards total.
- **Product Card** (shared component, reused on Browse page):
  - **Image Area**: Top portion, 200-240px height, colored placeholder background (gender-coded: coral for girls, sky-blue for boys, mint for unisex). Displays centered costume icon or placeholder text. On real implementation, shows product photo.
  - **Category Badge**: Small pill badge overlaying bottom-left of image area (e.g., "Traditional", "Fantasy"). Mint background, dark text.
  - **Body**:
    - Product name: Nunito SemiBold, text-lg, truncated to 2 lines.
    - Price: "Starting at Rs. XXX" in Inter SemiBold. The price value in sky-blue.
    - "View Details" button: Full-width within card, outlined or subtle style, links to `/product/[slug]`.
  - **Card Style**: White bg, rounded-xl, shadow hover effect (elevates on hover), overflow-hidden for image area.
- **View All CTA**: Text link or outlined button below grid, links to `/browse`.

### Section 4: Why Rent With Mirakan

```
+---------------------------------------------------------------+
|                  Why Rent With Mirakan?                        |
|                                                                |
|  [Save Money          ] [Fresh Styles Every Time ]             |
|  [Eco-Friendly Choice ] [Doorstep Delivery       ]             |
+---------------------------------------------------------------+
```

- **Background**: Off-White.
- **Layout**: 2x2 grid on md+, single column on mobile.
- **Benefit Cards**: Each card contains:
  - Lucide icon (e.g., `PiggyBank`, `Sparkles`, `Leaf`, `Truck`) in a colored circle.
  - Title: Nunito SemiBold.
  - Description: 1-2 sentences, Inter Regular.
  - Card has a left border accent in the respective palette color (4px solid).
  - White background, rounded-xl, subtle shadow.

### Section 5: Testimonials

```
+---------------------------------------------------------------+
|              What Parents Are Saying                           |
|                                                                |
|  [Testimonial Card] [Testimonial Card] [Testimonial Card]      |
+---------------------------------------------------------------+
```

- **Background**: White.
- **Layout**: 3-column grid on lg, single column on mobile.
- **Testimonial Card**:
  - **Star Rating**: 5 yellow stars (Lucide `Star` filled) at the top.
  - **Quote Text**: Italic body text, 2-4 lines.
  - **Author**: Name in bold, role/descriptor underneath (e.g., "Mother of two").
  - Card: Off-white background, rounded-xl, padding 24px, subtle border.

---

## Page 2: Browse (/browse)

The catalog browsing experience with filtering, sorting, and pagination.

### Layout Structure

```
Desktop (lg+):
+---------------------------------------------------------------+
| [Sticky Sidebar (w-64)]  |  [Sort Dropdown            ]      |
| Filters                  |  [Product] [Product] [Product]     |
|  - Category              |  [Product] [Product] [Product]     |
|  - Gender                |  [Product] [Product] [Product]     |
|  - Age Group             |                                    |
|  [Clear All]             |  [< 1 2 3 4 5 >]                  |
+---------------------------------------------------------------+

Mobile:
+---------------------------------------------------------------+
| [Filter Button]  [Sort Dropdown]                               |
| [Product] [Product]                                            |
| [Product] [Product]                                            |
| [< 1 2 3 >]                                                   |
+---------------------------------------------------------------+
```

### Filter Sidebar (Desktop: Sticky, Mobile: Bottom Sheet Drawer)

- **Desktop**: Fixed-width (w-64, 256px), sticky positioning (top: header height + offset), scrolls independently if content exceeds viewport.
- **Mobile**: Hidden by default. "Filters" button at top of page opens a bottom sheet / drawer sliding up from bottom. Close via X or "Apply" button.

**Filter Groups** (each is a collapsible section with heading):

1. **Category** (checkboxes):
   - Traditional
   - Fantasy
   - Western
   - Party Wear
   - Seasonal
   - Each checkbox: custom styled (sky-blue checked state), label text in Inter Regular.

2. **Gender** (checkboxes):
   - Boys
   - Girls
   - Unisex

3. **Age Group** (checkboxes):
   - Toddler (1-3 yrs)
   - Kids (4-8 yrs)
   - Pre-Teen (9-12 yrs)

- **Clear All Button**: Text button at bottom of filters, resets all checkboxes and navigates to `/browse` with no params.
- **URL Sync**: Every filter change updates URL search params (e.g., `?category=fantasy,traditional&gender=girls&age=kids`). This enables shareable/bookmarkable filtered views.

### Sort Controls

- **Position**: Top-right of the product grid area.
- **Component**: Dropdown/select with options:
  - Newest First (default)
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
- Stored in URL param: `?sort=price-asc`.

### Product Grid

- **Columns**: 3 on xl, 2 on sm, 1 on mobile (below sm).
- **Gap**: 24px (gap-6).
- **Product Card** (enhanced version of Home page card):
  - **Image Area**: Gender-coded background color.
    - Girls items: Coral (`#FF9AA2`) background.
    - Boys items: Sky Blue (`#81D4FA`) background.
    - Unisex items: Mint (`#A8E6CF`) background.
    - Centered placeholder icon or image.
  - **Badges Row**: Two small pills below image.
    - Category badge (e.g., "Fantasy") -- mint background.
    - Age badge (e.g., "Kids (4-8 yrs)") -- sky-light background.
  - **Product Name**: Nunito SemiBold, text-lg.
  - **Available Sizes**: Row of small size pills (e.g., S, M, L, XL) in muted style.
  - **Price**: "Rs. XXX / 3 days" in Inter SemiBold, sky-blue color.
  - **View Details Button**: Full-width, links to `/product/[slug]`.
  - Card interaction: Entire card has hover shadow elevation. Button has distinct hover state.

### Pagination

```
[< Prev]  [1] [2] [3] [4] [5]  [Next >]
```

- **Position**: Centered below the product grid.
- **Style**: Rounded pill buttons. Current page: sky-blue bg, white text. Other pages: white bg, gray border.
- **Prev/Next**: Disabled (grayed out, no pointer) when on first/last page.
- **URL**: Page stored as `?page=2`. Maintains all other filter params.
- **Items per page**: 9 (3x3 grid on desktop).

### Empty State

When no products match the current filters:
- Centered message: "No costumes found matching your filters."
- Subtext: "Try adjusting your filters or browse all costumes."
- "Clear Filters" button.

---

## Page 3: Product Detail (/product/[slug])

Full product information with size selection, rental period choice, and add-to-cart functionality.

### Breadcrumb Navigation

```
Home > Browse > [Product Name]
```

- Positioned at top of content area, below header.
- Links are sky-blue, current page (product name) is muted/non-linked.
- Chevron separators.

### Layout

```
+---------------------------------------------------------------+
| Home > Browse > Princess Costume                               |
|                                                                |
| +---------------------------+  +----------------------------+  |
| |                           |  | [Traditional] [Girls] [4-8]|  |
| |     Product Image         |  |                            |  |
| |     (gender-coded bg)     |  | Princess Costume           |  |
| |                           |  | Description text...        |  |
| |                           |  |                            |  |
| |                           |  | Select Size:               |  |
| +---------------------------+  | [S] [M] [L] [XL]          |  |
|                                | Not sure? Check Size Guide |  |
|                                |                            |  |
|                                | Rental Period:             |  |
|                                | [3 days] [7 days] [14 days]|  |
|                                |                            |  |
|                                | +------------------------+ |  |
|                                | | Rental: Rs. 599        | |  |
|                                | | Deposit: Rs. 500       | |  |
|                                | +------------------------+ |  |
|                                |                            |  |
|                                | [Add to Cart - Rs. 1,099] |  |
|                                |                            |  |
|                                | Delivery & Returns:       |  |
|                                | Truck Home Delivery Rs150 |  |
|                                | Store Pickup Free         |  |
|                                | Courier Return Rs150      |  |
|                                | Store Drop-off Free       |  |
+---------------------------------------------------------------+
```

- **Desktop**: 2-column layout. Left column ~50% for image(s), right column ~50% for details.
- **Mobile**: Single column, image on top, details below.

### Left Column: Image Gallery

- **Primary Image**: Large rectangle, gender-coded background color (same scheme as browse cards), centered placeholder icon/text.
- **Dimensions**: Aspect ratio approximately 4:3 or 1:1, rounded-xl, overflow-hidden.
- Future enhancement slot for thumbnail row below main image.

### Right Column: Product Details

**Top Section -- Identity:**
- **Badges Row**: Horizontal row of pill badges.
  - Category (e.g., "Traditional") -- mint bg.
  - Gender (e.g., "Girls") -- coral bg for girls, sky for boys, mint for unisex.
  - Age (e.g., "4-8 yrs") -- yellow-light bg.
- **Product Name**: `h1`, Nunito Bold, text-3xl.
- **Description**: 2-4 lines of body text, Inter Regular, muted color (`text-gray-600`).

**Interactive Section -- Selection:**

1. **Size Selector**:
   - Label: "Select Size" in Inter SemiBold.
   - Horizontal row of pill buttons: S, M, L, XL (and any other available sizes).
   - **Active state**: Sky Blue background, white text.
   - **Inactive state**: White/light-gray background, dark text, border.
   - **Unavailable sizes**: Grayed out, line-through text, not clickable.
   - Selecting a size updates the price display.

2. **Size Guide Link**:
   - Text: "Not sure about your size? Check our Size Guide"
   - "Size Guide" portion is a sky-blue link to `/size-guide`.
   - Lucide `Ruler` icon inline.

3. **Rental Period Selector**:
   - Label: "Rental Period".
   - 3-column grid of selectable cards:
     - **3 Days** -- Rs. XXX
     - **7 Days** -- Rs. XXX (may show "Popular" badge)
     - **14 Days** -- Rs. XXX
   - **Active card**: Sky Blue border (2px), light sky-blue background tint.
   - **Inactive card**: Gray border, white background.
   - Each card shows the duration prominently and price below.

4. **Price Summary Box**:
   - Background: Light yellow (`#FFEB3B` at ~15% opacity, or `bg-yellow-50`).
   - Rounded-xl, padding 16px.
   - Two line items:
     - "Rental Price: Rs. XXX" (based on size + duration selection)
     - "Refundable Deposit: Rs. 500" (or per-product deposit amount)
   - Horizontal rule.
   - "Total: Rs. X,XXX" in bold.

5. **Add to Cart Button**:
   - Full-width.
   - Yellow background (`#FFEB3B`), dark text, rounded-xl.
   - Text: "Add to Cart - Rs. X,XXX" (showing total including deposit).
   - Lucide `ShoppingCart` icon inline.
   - Hover: Darker yellow, slight scale.
   - Disabled state (no size selected): Grayed out, "Select a size" text.

**Bottom Section -- Delivery Info:**
- **Heading**: "Delivery & Returns" in Inter SemiBold.
- **List**: 4 items, each with icon + text:
  - `Truck` icon -- "Home Delivery: Rs. 150"
  - `Store` icon -- "Store Pickup: Free"
  - `RotateCcw` icon -- "Courier Return: Rs. 150"
  - `MapPin` icon -- "Store Drop-off: Free"
- Style: Compact list with muted text, icons in respective palette colors.

---

## Page 4: Size Guide (/size-guide)

Comprehensive sizing tool to eliminate guesswork and reduce support queries.

### Page Header

- **Title**: "Size Guide" in Nunito Bold, text-3xl.
- **Subtitle**: "Find the perfect fit for your little one. Use our measurement guide below."

### Section 1: Find My Size Tool

```
+---------------------------------------------------------------+
|                    Find Your Child's Size                      |
|                                                                |
|  Height (cm): [____]  Chest (cm): [____]  Waist (cm): [____]  |
|                                                                |
|                    [Find My Size]                               |
|                                                                |
|  +----------------------------------------------------------+ |
|  | Recommended Size: M (Medium)                              | |
|  | Confidence: Excellent Match                               | |
|  | Best fit for: Height 110-120cm, Chest 58-62cm             | |
|  +----------------------------------------------------------+ |
+---------------------------------------------------------------+
```

- **Background**: Off-white or very light card with subtle border.
- **Inputs**: 3 number input fields in a horizontal row (stack on mobile).
  - Height (cm) -- with Lucide `Ruler` icon.
  - Chest (cm) -- with Lucide `Circle` icon (or similar).
  - Waist (cm) -- with Lucide `Circle` icon.
  - Input style: Rounded-xl border, focus ring in sky-blue, padding 12px.
- **Button**: "Find My Size" in yellow CTA style, centered.
- **Result Box** (appears after calculation):
  - Mint green background (`#A8E6CF` at low opacity).
  - Rounded-xl, padding 20px.
  - **Recommended Size**: Large text, bold (e.g., "M (Medium)").
  - **Confidence Level**: Displayed as a label.
    - "Excellent Match" -- Mint/green badge.
    - "Good Match" -- Yellow badge.
    - "Approximate Match" -- Coral badge.
  - **Fit Details**: Text showing the range the size covers.
  - Lucide `CheckCircle` icon for excellent, `AlertCircle` for approximate.

### Section 2: Size Chart Table

```
+------+-------+--------+-------+-------+------+----------+------+------+
| Size | Age   | Height | Chest | Waist | Hip  | Shoulder | Arm  | Leg  |
+------+-------+--------+-------+-------+------+----------+------+------+
| XS   | 1-2   | 80-90  | 48-52 | 46-50 | ...  | ...      | ...  | ...  |
| S    | 2-4   | 90-100 | 52-56 | 50-54 | ...  | ...      | ...  | ...  |
| M    | 4-6   | 100-115| 56-60 | 54-58 | ...  | ...      | ...  | ...  |
| L    | 6-8   | 115-130| 60-66 | 58-62 | ...  | ...      | ...  | ...  |
| XL   | 8-10  | 130-145| 66-72 | 62-68 | ...  | ...      | ...  | ...  |
| XXL  | 10-12 | 145-155| 72-78 | 68-74 | ...  | ...      | ...  | ...  |
+------+-------+--------+-------+-------+------+----------+------+------+
```

- **Table Style**:
  - Header row: Sky Blue background, white bold text.
  - Body rows: Alternating white and off-white (`#F9F7F2`) for readability.
  - All measurements in centimeters.
  - Cell padding: 12-16px.
  - Rounded-xl on the table container, overflow-hidden.
  - Horizontal scroll on mobile if needed (wrapped in `overflow-x-auto`).
- **Columns**: Size, Age Range, Height, Chest, Waist, Hip, Shoulder Width, Arm Length, Leg Length.
- **Rows**: 6 sizes (XS through XXL).

### Section 3: How to Measure (Measurement Instructions)

```
+---------------------------------------------------------------+
|                  How to Measure Your Child                     |
|                                                                |
|  [Height Card      ]  [Chest Card       ]                      |
|  [Waist Card       ]  [Hip Card         ]                      |
|  [Shoulder Card    ]  [Arm Length Card   ]                      |
|  [Leg Length Card   ]                                           |
+---------------------------------------------------------------+
```

- **Layout**: 2-column grid on md+, single column on mobile.
- **7 Measurement Guide Cards**, one per body measurement:
  1. **Height**
  2. **Chest**
  3. **Waist**
  4. **Hip**
  5. **Shoulder Width**
  6. **Arm Length**
  7. **Leg Length**

- **Card Structure** (each):
  - **Icon**: Lucide icon in a colored circle (each card uses a different palette color for variety -- sky, mint, yellow, coral, rotating).
  - **Measurement Name**: Nunito SemiBold, text-lg.
  - **Instruction Text**: 1-2 sentences describing exactly how to take the measurement (e.g., "Stand your child against a wall. Mark the top of their head and measure from the floor to the mark.").
  - **Pro Tip**: Highlighted tip box with Lucide `Lightbulb` icon (e.g., "Tip: Measure in the morning when your child is standing straight.").
  - Card style: White bg, rounded-xl, shadow-sm, padding 20px, top-left colored border accent (4px).

---

## Page 5: Cart & Checkout (/cart)

Single-page flow that transitions from cart view to multi-step checkout.

### State A: Cart View

```
+---------------------------------------------------------------+
| Your Cart (3 items)                                            |
|                                                                |
| +--------------------------------------+  +-----------------+ |
| | [Img] Princess Costume               |  | Order Summary   | |
| |       Size: M | 7 Days               |  |                 | |
| |       [-] 1 [+]          Rs. 599     |  | Subtotal: 1,797 | |
| |       [Remove]  Deposit: Rs. 500     |  | Deposit:  1,500 | |
| |                                      |  | Delivery:   TBD | |
| | [Img] Pirate Outfit                  |  | Return:     TBD | |
| |       Size: L | 3 Days               |  | --------------- | |
| |       [-] 1 [+]          Rs. 499     |  | Total:    3,297 | |
| |       [Remove]  Deposit: Rs. 500     |  |                 | |
| |                                      |  | [Proceed to     | |
| | [Img] Fairy Wings Set                |  |  Checkout]      | |
| |       Size: S | 14 Days              |  +-----------------+ |
| |       [-] 1 [+]          Rs. 699     |                      |
| |       [Remove]  Deposit: Rs. 500     |                      |
| +--------------------------------------+                      |
+---------------------------------------------------------------+
```

**Layout**: 2-column on lg+ (items ~65%, summary ~35%), single column on mobile (summary sticks to bottom or follows items).

**Cart Item Row**:
- **Image**: Small square (80x80px), gender-coded background, rounded-lg.
- **Product Name**: Linked to `/product/[slug]`, Nunito SemiBold. Hover underline.
- **Details**: "Size: M | Rental: 7 Days" in muted text.
- **Quantity Controls**: Minus button, count display, Plus button. Inline, compact.
  - Buttons: Small rounded circles, sky-blue on hover.
  - Min quantity: 1 (minus disabled at 1).
- **Remove Button**: Text link or icon button (Lucide `Trash2`), coral/red color on hover.
- **Pricing**: Right-aligned.
  - "Rs. 599" -- rental price in bold.
  - "Deposit: Rs. 500" -- smaller, muted text below.

**Empty Cart State**:
- Centered on page.
- Large Lucide `ShoppingBag` icon (64px), muted gray.
- "Your cart is empty" heading.
- "Browse our collection and find the perfect costume!" subtext.
- "Browse Costumes" yellow CTA button linking to `/browse`.

**Order Summary Sidebar**:
- Sticky on desktop (within its column).
- White card, rounded-xl, shadow-md, padding 24px.
- Line items:
  - Subtotal (sum of rental prices): Rs. X,XXX
  - Refundable Deposit (sum of deposits): Rs. X,XXX
  - Delivery Fee: "Calculated at checkout" (grayed) or amount once chosen.
  - Return Fee: "Calculated at checkout" (grayed) or amount once chosen.
  - Horizontal divider.
  - **Total**: Bold, larger text, sky-blue color.
- **"Proceed to Checkout" Button**: Full-width, yellow CTA, rounded-xl.
  - Disabled if cart is empty.

### State B: Checkout Flow

Replaces the cart items view. The Order Summary sidebar persists and updates live.

**Step Indicator / Stepper**:

```
[1. Contact] --- [2. Delivery] --- [3. Return] --- [4. Terms] --- [5. Payment]
   (mint)           (sky)           (gray)          (gray)          (gray)
```

- Horizontal stepper bar at top of checkout area.
- **Completed steps**: Mint green circle with checkmark icon.
- **Current step**: Sky Blue circle with step number, label in bold.
- **Future steps**: Gray circle with step number, muted label.
- Connected by a line/bar that fills with color as steps complete.
- On mobile: May show only current step label with "Step X of 5" indicator.

---

**Step 1: Contact Information**

- **Heading**: "Contact Information"
- **Fields**:
  - Full Name -- text input, required. Lucide `User` icon.
  - Email Address -- email input, required. Lucide `Mail` icon.
  - Phone Number -- tel input, required. Lucide `Phone` icon.
- **Validation**: Zod schema validation.
  - Name: minimum 2 characters.
  - Email: valid email format.
  - Phone: valid phone number pattern (10 digits for Indian numbers).
  - Inline error messages below each field in coral/red text.
  - Errors appear on blur or on "Next" attempt.
- **Input Style**: Full-width, rounded-xl border, icon prefix inside input, focus ring sky-blue.
- **Navigation**: "Next" button (sky-blue bg, white text) at bottom-right. No "Back" (first step).

---

**Step 2: Delivery Option**

- **Heading**: "Choose Delivery Option"
- **Radio Group**: Two large selectable cards (not standard radio buttons).

  1. **Home Delivery -- Rs. 150**
     - Lucide `Truck` icon.
     - Description: "We'll deliver to your doorstep."
     - **Conditional fields** (shown when selected):
       - Street Address -- textarea, required.
       - City -- text input, required.
       - State -- text input, required.
       - PIN Code -- text input, required.
       - All fields validated (PIN code: 6 digits).
     - Card border: sky-blue when selected.

  2. **Store Pickup -- Free**
     - Lucide `Store` icon.
     - Description: "Pick up from our store location."
     - When selected: Shows store address details (static text).
     - Card border: sky-blue when selected. "FREE" badge in mint.

- **Navigation**: "Back" (outlined) + "Next" (sky-blue filled).
- Order Summary updates: Delivery fee line item updates to Rs. 150 or Rs. 0.

---

**Step 3: Return Option**

- **Heading**: "Choose Return Option"
- **Radio Group**: Two large selectable cards (same style as delivery).

  1. **Courier Return -- Rs. 150**
     - Lucide `RotateCcw` icon.
     - Description: "Schedule a pickup from your address."
     - Card border: sky-blue when selected.

  2. **Store Drop-off -- Free**
     - Lucide `MapPin` icon.
     - Description: "Drop off at our store within the rental period."
     - "FREE" badge in mint.
     - Card border: sky-blue when selected.

- **Late Return Policy Info Box**:
  - Positioned below the radio group.
  - Yellow/amber light background, rounded-xl.
  - Lucide `AlertTriangle` icon.
  - Text: "Late returns are charged at Rs. XX per day. Please return items on time to avoid additional charges."

- **Navigation**: "Back" + "Next".
- Order Summary updates: Return fee line item updates.

---

**Step 4: Terms & Agreement**

- **Heading**: "Rental Agreement"
- **Terms Container**:
  - Scrollable box (max-height ~300px, `overflow-y-auto`).
  - Rounded-xl border, off-white background.
  - Contains a bulleted/numbered list of rental terms and conditions:
    - Rental period and return deadlines.
    - Deposit refund conditions (item returned undamaged).
    - Damage/loss liability.
    - Cancellation policy.
    - Late return fees.
    - Care instructions for rented items.
- **Acceptance Checkbox**:
  - Below the scrollable area.
  - Custom checkbox (sky-blue when checked).
  - Label: "I have read and agree to the rental terms and conditions."
  - "Next" button disabled until checkbox is checked.

- **Navigation**: "Back" + "Next" (disabled until checkbox checked).

---

**Step 5: Payment**

- **Heading**: "Payment"
- **Payment Summary Card**:
  - Prominent display of total amount to pay.
  - "Total Amount: Rs. X,XXX" in large bold text.
  - Breakdown reminder: "Includes Rs. X,XXX rental + Rs. X,XXX refundable deposit + Rs. XXX fees"
- **Security Badge**:
  - Lucide `Shield` or `Lock` icon.
  - "Secure Payment" text.
  - Muted/reassuring styling.
- **Pay Button**:
  - Full-width, yellow CTA, large.
  - Text: "Pay Rs. X,XXX" with the exact total.
  - Lucide `CreditCard` icon inline.
- **Note**: This is a mock payment UI. In production, this step would integrate with a payment gateway (Razorpay, Stripe, etc.). The current implementation simulates success on click.

- **Navigation**: "Back" + "Pay" (replaces "Next").

---

### State C: Order Confirmation

Replaces the entire cart/checkout view upon successful payment.

```
+---------------------------------------------------------------+
|                                                                |
|                    [Check Circle Icon]                          |
|                                                                |
|              Order Placed Successfully!                         |
|                                                                |
|              Order #MRK-XXXXX                                   |
|              Total Paid: Rs. X,XXX                              |
|                                                                |
|              [Continue Shopping]                                 |
|                                                                |
+---------------------------------------------------------------+
```

- **Centered layout**, generous vertical padding.
- **Success Icon**: Large Lucide `CheckCircle` icon (64-80px) in Mint Green.
- **Heading**: "Order Placed Successfully!" in Nunito Bold, text-2xl.
- **Order Number**: Generated mock order ID (e.g., "MRK-" + random alphanumeric). Displayed in muted text.
- **Total Paid**: Prominent display of the charged amount.
- **Continue Shopping Button**: Yellow CTA, links to `/browse`.
- **Note**: Cart is cleared upon reaching this state.

---

## Interaction & State Summary

| Interaction              | Behavior                                                       |
|--------------------------|----------------------------------------------------------------|
| Filter change (Browse)   | Updates URL params, re-renders grid, resets to page 1          |
| Sort change (Browse)     | Updates URL param, re-renders grid, maintains filters          |
| Size selection (Product) | Highlights selected pill, may update price                     |
| Rental period (Product)  | Highlights selected card, updates price summary and cart CTA   |
| Add to Cart              | Adds item to client-side cart state, updates header badge count|
| Quantity +/-             | Updates count, recalculates line item and summary totals       |
| Remove from cart         | Removes item, recalculates totals, shows empty state if last   |
| Checkout step navigation | Validates current step before advancing, updates stepper       |
| Payment                  | Simulates success, clears cart, shows confirmation             |
| Mobile nav toggle        | Slides drawer in/out with overlay                              |

---

## Responsive Behavior Summary

| Component          | Mobile (<640px)        | Tablet (640-1024px)    | Desktop (1024px+)        |
|--------------------|------------------------|------------------------|--------------------------|
| Header nav         | Hamburger + drawer     | Hamburger + drawer     | Inline links             |
| Hero CTAs          | Stacked vertically     | Side by side           | Side by side             |
| How It Works cards | 1-column               | 2-column               | 4-column                 |
| Product grid       | 1-column               | 2-column               | 3-column                 |
| Browse filters     | Bottom sheet drawer    | Bottom sheet drawer    | Sticky sidebar           |
| Product detail     | Single column           | Single column          | 2-column (image + details)|
| Size guide inputs  | Stacked                | Horizontal row         | Horizontal row           |
| Cart layout        | Single column           | Single column          | 2-column (items + summary)|
| Checkout stepper   | "Step X of 5" text     | Compact stepper        | Full horizontal stepper  |
| Footer             | Single column           | 2-column               | 3-column                 |

---

## Accessibility Notes

- All interactive elements have visible focus rings (sky-blue outline).
- Buttons and links meet minimum 48px touch target on mobile.
- Color is never the sole indicator of state -- icons, text labels, and borders supplement color coding.
- Form inputs have associated labels (visually or via `aria-label`).
- Star ratings in testimonials include `aria-label` with numeric value.
- Modal/drawer focus is trapped when open; Escape key closes them.
- Sufficient contrast ratios maintained: dark text on light backgrounds, white text on colored backgrounds tested for WCAG AA.

---

*This document serves as the complete UI specification for the Mirakan 5-page implementation. Every layout, component, color, interaction, and responsive behavior is documented above for faithful reproduction.*
