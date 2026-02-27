# Vortex UI Components Documentation

## Overview

This document provides usage instructions for all UI components in the Vortex Design System. All components are located in `src/components/ui/` and can be imported from `@/components/ui`.

```tsx
import { Button, Badge, Card, Input, ProgressBadge, PriorityIndicator } from "@/components/ui";
```

---

## Button

A versatile button component with multiple variants and sizes.

### Import

```tsx
import { Button } from "@/components/ui";
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"primary"` \| `"secondary"` \| `"outline"` \| `"ghost"` \| `"danger"` | `"primary"` | Visual style of the button |
| size | `"sm"` \| `"md"` \| `"lg"` | `"md"` | Size of the button |
| isLoading | `boolean` | `false` | Shows loading spinner and disables button |
| disabled | `boolean` | `false` | Disables the button |

### Examples

```tsx
// Primary button (default)
<Button>Click me</Button>

// Secondary button
<Button variant="secondary">Secondary</Button>

// Outline button
<Button variant="outline">Outline</Button>

// Ghost button
<Button variant="ghost">Ghost</Button>

// Danger button
<Button variant="danger">Delete</Button>

// Different sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Loading state
<Button isLoading>Saving...</Button>

// Disabled state
<Button disabled>Disabled</Button>
```

### Variant Colors

- **primary**: Teal (#008C96) - Main actions
- **secondary**: Black (#1A191D) - Secondary actions
- **outline**: Transparent with border - Tertiary actions
- **ghost**: Transparent - Subtle actions
- **danger**: Red (#E7000B) - Destructive actions

---

## Badge

A label component for tags, categories, and status indicators.

### Import

```tsx
import { Badge } from "@/components/ui";
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"blue"` \| `"green"` \| `"red"` \| `"orange"` \| `"purple"` \| `"brown"` \| `"black"` \| `"success"` \| `"warning"` | `"blue"` | Color variant |

### Examples

```tsx
// Tag colors
<Badge variant="blue">Blue</Badge>
<Badge variant="green">Green</Badge>
<Badge variant="red">Red</Badge>
<Badge variant="orange">Orange</Badge>
<Badge variant="purple">Purple</Badge>
<Badge variant="brown">Brown</Badge>
<Badge variant="black">Black</Badge>

// Status badges
<Badge variant="success">Completed</Badge>
<Badge variant="warning">Pending</Badge>
```

### Color Reference

| Variant | Background | Text/Border |
|---------|------------|-------------|
| blue | #EFF6FF | #155DFC |
| green | #ECFDF5 | #009966 |
| red | #FEF2F2 | #E7000B |
| orange | #FEF3C7 | #F59E0B |
| purple | #EDE9FE | #8B5CF6 |
| brown | #FEF3C7 | #78350F |
| black | #E5E7EB | #1F2937 |
| success | #EBF8DD | #78B927 |
| warning | #FFF0C5 | #E0AC00 |

---

## Card

A container component for grouping related content.

### Import

```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
```

### Subcomponents

- **Card**: Main container with padding, border, and shadow
- **CardHeader**: Container for the card header area
- **CardTitle**: Styled heading for the card (uses text-h3)
- **CardContent**: Container for the main content (uses text-body)

### Examples

```tsx
// Basic card
<Card>
  <p>Card content here</p>
</Card>

// Card with header and content
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>This is the card content.</p>
  </CardContent>
</Card>

// Custom styling
<Card className="bg-blue-50">
  <CardContent>
    Custom styled card
  </CardContent>
</Card>
```

### Styling

- **Background**: White (#FFFFFF)
- **Border**: 1px solid #D9D9D9
- **Border Radius**: 8px (rounded-lg)
- **Padding**: 24px (p-6)
- **Shadow**: shadow-sm

---

## Input

A form input component with label, error, and helper text support.

### Import

```tsx
import { Input } from "@/components/ui";
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | `string` | - | Label text displayed above the input |
| error | `string` | - | Error message (shows red border and text) |
| helperText | `string` | - | Helper text displayed below input |
| disabled | `boolean` | `false` | Disables the input |

Plus all standard HTML input attributes (placeholder, type, value, onChange, etc.)

### Examples

```tsx
// Basic input
<Input placeholder="Enter text..." />

// With label
<Input label="Email" placeholder="Enter email..." />

// With helper text
<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
/>

// With error
<Input
  label="Username"
  error="Username is already taken"
/>

// Disabled
<Input label="Read Only" disabled value="Cannot edit" />

// Controlled input
const [value, setValue] = useState("");
<Input
  label="Name"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### States

- **Default**: Gray border (#D9D9D9)
- **Focus**: Teal ring (#008C96)
- **Error**: Red border (#E7000B)
- **Disabled**: Gray background (#F5F6F7)

---

## ProgressBadge

A status indicator component for showing workflow progress.

### Import

```tsx
import { ProgressBadge } from "@/components/ui";
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| status | `"approved"` \| `"in-progress"` \| `"no-progress"` \| `"needs-review"` \| `"paused"` \| `"needs-approval"` | Yes | Current status |

### Examples

```tsx
<ProgressBadge status="approved" />
<ProgressBadge status="in-progress" />
<ProgressBadge status="no-progress" />
<ProgressBadge status="needs-review" />
<ProgressBadge status="paused" />
<ProgressBadge status="needs-approval" />
```

### Status Reference

| Status | Background | Border | Icon |
|--------|------------|--------|------|
| approved | #EBF8DD | #78B927 | ✓ |
| in-progress | #FFF0C5 | #E0AC00 | ◔ |
| no-progress | #F5F6F7 | #D9D9D9 | ○ |
| needs-review | #EFF6FF | #155DFC | ⚑ |
| paused | #FEF3C7 | #F59E0B | ⏸ |
| needs-approval | #EDE9FE | #8B5CF6 | ◉ |

---

## PriorityIndicator

A visual indicator showing task priority levels.

### Import

```tsx
import { PriorityIndicator } from "@/components/ui";
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| priority | `"top"` \| `"medium"` \| `"low"` \| `"unassigned"` | Required | Priority level |
| showLabel | `boolean` | `false` | Show text label next to indicators |

### Examples

```tsx
// Without labels
<PriorityIndicator priority="top" />
<PriorityIndicator priority="medium" />
<PriorityIndicator priority="low" />
<PriorityIndicator priority="unassigned" />

// With labels
<PriorityIndicator priority="top" showLabel />
<PriorityIndicator priority="medium" showLabel />
<PriorityIndicator priority="low" showLabel />
<PriorityIndicator priority="unassigned" showLabel />
```

### Priority Reference

| Priority | Filled Boxes | Color |
|----------|--------------|-------|
| top | 3 | #E7000B (Red) |
| medium | 2 | #F59E0B (Orange) |
| low | 1 | #009966 (Green) |
| unassigned | 0 | #D9D9D9 (Gray) |

---

## Typography Classes

Custom CSS classes for typography based on the design system.

### Usage

```tsx
<h1 className="text-display">Display Text (80px)</h1>
<h1 className="text-h1">Heading 1 (40px)</h1>
<h2 className="text-h2">Heading 2 (32px)</h2>
<h3 className="text-h3">Heading 3 (24px)</h3>
<h4 className="text-h4">Heading 4 (20px)</h4>
<p className="text-body-lg">Body Large (24px)</p>
<p className="text-body">Body (18px)</p>
<p className="text-body-sm">Body Small (16px)</p>
<span className="text-caption">Caption (14px)</span>
```

### Typography Scale

| Class | Size | Weight | Line Height |
|-------|------|--------|-------------|
| text-display | 80px | 400 | normal |
| text-h1 | 40px | 500 | 1.15 |
| text-h2 | 32px | 500 | 1.15 |
| text-h3 | 24px | 500 | 1.15 |
| text-h4 | 20px | 600 | 1.15 |
| text-body-lg | 24px | 400 | 1.72 |
| text-body | 18px | 400 | 1.72 |
| text-body-sm | 16px | 400 | 1.5 |
| text-caption | 14px | 400 | 1.15 |

---

## Color Variables

CSS custom properties available globally.

### Primary Teal

```css
--color-primary-900: #008C96  /* Main brand color */
--color-primary-800: #00ABB8
--color-primary-700: #23BFCA
--color-primary-600: #18CFDC
--color-primary-500: #2FCFDA
--color-primary-400: #63DBE3
--color-primary-300: #8DDDE2
--color-primary-200: #A8EBF0
--color-primary-100: #CBF3F6
```

### Neutral

```css
--color-neutral-900: #1A191D  /* Primary black */
--color-neutral-800: #4C4E52
--color-neutral-700: #6A6E73
--color-neutral-600: #7F8387
--color-neutral-500: #989DA3
--color-neutral-400: #BCC0C4
--color-neutral-300: #D9D9D9
--color-neutral-200: #F5F6F7
--color-neutral-100: #FCFCFC
```

### Status Colors

```css
--color-success-300: #78B927
--color-success-100: #EBF8DD
--color-warning-400: #E0AC00
--color-warning-100: #FFF0C5
--color-critical: #FB2C36
```

---

## Spacing

Based on the 8-point grid system.

```css
--spacing-xs: 4px    /* 8 × 0.5 */
--spacing-sm: 8px    /* 8 × 1 */
--spacing-md: 16px   /* 8 × 2 */
--spacing-lg: 24px   /* 8 × 3 */
--spacing-xl: 32px   /* 8 × 4 */
--spacing-2xl: 48px  /* 8 × 6 */
--spacing-3xl: 64px  /* 8 × 8 */
--spacing-4xl: 80px  /* 8 × 10 */
```

---

## File Structure

```
src/
├── app/
│   ├── globals.css      # Design tokens & typography
│   ├── layout.tsx       # Root layout with fonts
│   └── page.tsx         # Design system showcase
└── components/
    └── ui/
        ├── index.ts           # Barrel export
        ├── Button.tsx         # Button component
        ├── Badge.tsx          # Badge component
        ├── Card.tsx           # Card components
        ├── Input.tsx          # Input component
        ├── ProgressBadge.tsx  # Progress badge
        └── PriorityIndicator.tsx  # Priority indicator
```
