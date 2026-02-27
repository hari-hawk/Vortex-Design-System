"use client";

import ReactMarkdown from "react-markdown";
import Link from "next/link";

const readmeContent = `# Vortex Metal Manufacturing - Design System Documentation

## Overview

This document provides a comprehensive text-based specification for the Vortex Metal Manufacturing design system. This documentation is intended to be used by developers, designers, and AI assistants like Claude to implement the visual identity and user interface components for the Vortex platform.

**Company**: Vortex Metal Manufacturing
**Location**: Richmond, Virginia
**Specialization**: Ductwork fabrication for commercial, industrial, and residential HVAC applications
**Products**: Rectangular and spiral duct systems

---

## 1. Brand Identity

### 1.1 Logo Specifications

The Vortex logo has three primary use cases:

#### Sidebar Logo
- **Dimensions**: 143px × 28px
- **Background**: Dark (#1A191D)
- **Usage**: Navigation sidebar

#### Logo on White Background
- **Dimensions**: 143px × 28px
- **Background**: White or light surfaces (#FAFAFA)
- **Usage**: Headers, documents, light-themed areas

---

## 2. Color System

The color system defines Vortex's visual identity, establishing brand recognition, emotional connections, and visual hierarchy.

### 2.1 Primary Colors

These are the core brand colors that define Vortex's visual identity. The teal represents innovation and precision in metalwork.

#### Primary Teal Palette
- **900 (Primary)**: \`#008C96\` - Main brand color
- **800**: \`#00ABB8\`
- **700**: \`#23BFCA\`
- **600**: \`#18CFDC\`
- **500**: \`#2FCFDA\`
- **400**: \`#63DBE3\`
- **300**: \`#8DDDE2\`
- **200**: \`#A8EBF0\`
- **100**: \`#CBF3F6\`

**Usage**: Primary actions, brand elements, headers, key UI components

#### Primary Black/Neutral Palette
- **900 (Primary Black)**: \`#1A191D\`
- **800**: \`#4C4E52\`
- **700**: \`#6A6E73\`
- **600**: \`#7F8387\`
- **500**: \`#989DA3\`
- **400**: \`#BCC0C4\`
- **300**: \`#D9D9D9\`
- **200**: \`#F5F6F7\`
- **100**: \`#FCFCFC\`

**Primary White**: \`#FFFFFF\`

**Usage**: Text, borders, backgrounds, neutral UI elements

### 2.2 Background Colors

- **Gray**: \`#F3F4F6\`
- **Blue Light**: \`#EFF6FF\`
- **Gray Light**: \`#F9FAFB\`
- **Background White**: \`#FFFFFF\`

### 2.3 Tag Colors

Colors for tags, labels, and status indicators organized by color family:

#### Blue Tags
- **Blue**: \`#155DFC\`
- **Blue Light**: \`#EFF6FF\`

#### Green Tags
- **Green**: \`#009966\`
- **Green Light**: \`#ECFDF5\`

#### Red Tags
- **Red**: \`#E7000B\`
- **Red Light**: \`#FEF2F2\`

#### Orange Tags
- **Orange**: \`#F59E0B\`
- **Orange Light**: \`#FEF3C7\`

#### Purple Tags
- **Purple**: \`#8B5CF6\`
- **Purple Light**: \`#EDE9FE\`

#### Brown Tags
- **Brown**: \`#78350F\`
- **Brown Light**: \`#FEF3C7\`

#### Black Tags
- **Black**: \`#1F2937\`
- **Black Light**: \`#E5E7EB\`

### 2.4 Accent Colors

- **Critical Flags**: \`#FB2C36\` - For urgent alerts and critical status
- **Special Requirements**: \`#FFFBEB\` - For highlighting special notes

### 2.5 Success Colors
- **Success/300**: \`#78B927\`
- **Success/100**: \`#EBF8DD\`

### 2.6 Warning Colors
- **Warning/400**: \`#E0AC00\`
- **Warning/100**: \`#FFF0C5\`

---

## 3. Typography

### 3.1 Font Families

#### Primary Font: Google Sans
- **Weights Available**: Regular (400), Medium (500), SemiBold (600)
- **Usage**: Headlines, body text, UI labels, buttons

#### Secondary Font: MD Primer
- **Weights Available**: Regular (400)
- **Usage**: Body text, descriptions, mobile interfaces

### 3.2 Type Scale

| Style | Size | Weight | Line Height |
|-------|------|--------|-------------|
| Display | 80px | 400 | Normal |
| Heading 1 | 40px | 500 | 1.15 |
| Heading 2 | 32px | 500 | 1.15 |
| Heading 3 | 24px | 500 | 1.15 |
| Heading 4 | 20px | 600 | 1.15 |
| Body Large | 24px | 400 | 1.72 |
| Body | 18px | 400 | 1.72 |
| Body Small | 16px | 400 | 1.5 |
| Caption | 14px | 400 | 1.15 |

---

## 4. Spacing & Layout

### 4.1 8-Point Grid System

The design uses an 8-point grid system where all spacing and sizing increments are multiples of 8.

| Token | Value | Formula |
|-------|-------|---------|
| xs | 4px | 8×0.5 |
| sm | 8px | 8×1 |
| md | 16px | 8×2 |
| lg | 24px | 8×3 |
| xl | 32px | 8×4 |
| 2xl | 48px | 8×6 |
| 3xl | 64px | 8×8 |
| 4xl | 80px | 8×10 |

---

## 5. Grid & Breakpoints

### 5.1 Responsive Breakpoints

| Breakpoint | Range | Usage |
|------------|-------|-------|
| XL | 1440px+ | Large desktop |
| L | 1240-1440px | Desktop |
| M | 905-1239px | Tablet |
| S | 600-904px | Large phone |
| XS | 0-599px | Mobile |

---

## 6. UI Components

### 6.1 Priority Indicators

| State | Filled | Color |
|-------|--------|-------|
| Top | 3 boxes | Red #E7000B |
| Medium | 2 boxes | Orange #F59E0B |
| Low | 1 box | Green #009966 |
| Unassigned | 0 boxes | Gray #D9D9D9 |

### 6.2 Progress Badges

| Status | Background | Border |
|--------|------------|--------|
| Approved | #EBF8DD | #78B927 |
| In Progress | #FFF0C5 | #E0AC00 |
| No Progress | #F5F6F7 | #D9D9D9 |
| Needs Review | #EFF6FF | #155DFC |
| Paused | #FEF3C7 | #F59E0B |
| Needs Approval | #EDE9FE | #8B5CF6 |

---

## 7. Design Tokens Summary

### Color Tokens
\`\`\`css
--colors-primary-teal-900: #008C96
--colors-primary-teal-800: #00ABB8
--colors-primary-teal-700: #23BFCA
--colors-primary-black-900: #1A191D
--colors-primary-black-800: #4C4E52
--colors-success-300: #78B927
--colors-warning-400: #E0AC00
\`\`\`

### Spacing Tokens
\`\`\`css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-2xl: 48px
--spacing-3xl: 64px
--spacing-4xl: 80px
\`\`\`

### Border Radius Tokens
\`\`\`css
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 16px
--radius-xl: 24px
\`\`\`

---

## 8. Accessibility

The design system adheres to **WCAG 2.2 Level AA** guidelines:

- Contrast ratio: 4.5:1 minimum for text
- Touch targets: 24×24px minimum
- Keyboard navigation support
- Focus states visible
- Screen reader compatible

---

## 9. Implementation Notes

1. Always use the 8-point grid system for spacing
2. Maintain consistent color usage across components
3. Follow accessibility guidelines (WCAG 2.2 Level AA)
4. Use semantic HTML with proper ARIA labels
5. Ensure keyboard navigation for all interactive elements
6. Test responsive behavior across all breakpoints

---

**Version**: 1.0
**Last Updated**: 2026-01-24
**Prepared for**: Vortex Metal Manufacturing
`;

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#1A191D] text-white px-8 py-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#008C96] rounded-lg flex items-center justify-center font-bold text-xl">
              V
            </div>
            <span className="text-xl font-semibold">Vortex Docs</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[#989DA3] hover:text-white transition-colors"
            >
              Components
            </Link>
            <Link
              href="/docs"
              className="text-white font-medium"
            >
              Design System
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-8 py-12">
        <article className="prose prose-lg max-w-none prose-headings:text-[#1A191D] prose-h1:text-4xl prose-h1:font-medium prose-h2:text-2xl prose-h2:font-medium prose-h2:border-b prose-h2:border-[#D9D9D9] prose-h2:pb-2 prose-h2:mt-12 prose-h3:text-xl prose-h3:font-medium prose-h4:text-lg prose-h4:font-semibold prose-p:text-[#4C4E52] prose-strong:text-[#1A191D] prose-code:bg-[#F5F6F7] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[#008C96] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[#1A191D] prose-pre:text-[#CBF3F6] prose-table:border prose-table:border-[#D9D9D9] prose-th:bg-[#F5F6F7] prose-th:text-[#1A191D] prose-th:font-medium prose-th:px-4 prose-th:py-2 prose-td:px-4 prose-td:py-2 prose-td:border prose-td:border-[#D9D9D9] prose-hr:border-[#D9D9D9] prose-ul:text-[#4C4E52] prose-li:marker:text-[#008C96]">
          <ReactMarkdown>{readmeContent}</ReactMarkdown>
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-[#F5F6F7] px-8 py-8 mt-16">
        <div className="max-w-4xl mx-auto text-center text-[#6A6E73]">
          <p>Vortex Metal Manufacturing - Design System v1.0</p>
        </div>
      </footer>
    </div>
  );
}
