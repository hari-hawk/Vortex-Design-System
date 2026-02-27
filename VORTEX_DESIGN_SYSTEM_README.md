# Vortex Metal Manufacturing - Design System Documentation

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
- **900 (Primary)**: `#008C96` - Main brand color
- **800**: `#00ABB8`
- **700**: `#23BFCA`
- **600**: `#18CFDC`
- **500**: `#2FCFDA`
- **400**: `#63DBE3`
- **300**: `#8DDDE2`
- **200**: `#A8EBF0`
- **100**: `#CBF3F6`

**Usage**: Primary actions, brand elements, headers, key UI components

#### Primary Black/Neutral Palette
- **900 (Primary Black)**: `#1A191D`
- **800**: `#4C4E52`
- **700**: `#6A6E73`
- **600**: `#7F8387`
- **500**: `#989DA3`
- **400**: `#BCC0C4`
- **300**: `#D9D9D9` (also `#DEDFE0`)
- **200**: `#F5F6F7`
- **100**: `#FCFCFC`

**Primary White**: `#FFFFFF`

**Usage**: Text, borders, backgrounds, neutral UI elements

### 2.2 Background Colors

- **Gray**: `#F3F4F6`
- **Blue Light**: `#EFF6FF`
- **Gray Light**: `#F9FAFB`
- **Background White**: `#FFFFFF`

### 2.3 Tag Colors

Colors for tags, labels, and status indicators organized by color family:

#### Blue Tags
- **Blue**: `#155DFC`
- **Blue Light**: `#EFF6FF`

#### Green Tags
- **Green**: `#009966`
- **Green Light**: `#ECFDF5`

#### Red Tags
- **Red**: `#E7000B`
- **Red Light**: `#FEF2F2`

#### Orange Tags
- **Orange**: `#F59E0B`
- **Orange Light**: `#FEF3C7`
- **Orange 2**: `#F54900`
- **Orange Light 2**: `#FFF7ED`

#### Purple Tags
- **Purple**: `#8B5CF6`
- **Purple Light**: `#EDE9FE`

#### Brown Tags
- **Brown**: `#78350F`
- **Brown Light**: `#FEF3C7`

#### Black Tags
- **Black**: `#1F2937`
- **Black Light**: `#E5E7EB`

### 2.4 Accent Colors

Special purpose colors for critical UI elements:

- **Critical Flags**: `#FB2C36` - For urgent alerts and critical status
- **Special Requirements**: `#FFFBEB` - For highlighting special notes or requirements

### 2.5 Success Colors
- **Success/300**: `#78B927`
- **Success/100**: `#EBF8DD`

### 2.6 Warning Colors
- **Warning/400**: `#E0AC00`
- **Warning/100**: `#FFF0C5`

---

## 3. Typography

### 3.1 Font Families

#### Primary Font: Google Sans
- **Weights Available**: Regular (400), Medium (500), SemiBold (600)
- **Usage**: Headlines, body text, UI labels, buttons
- **Font Variation Settings**: `'GRAD' 0`

#### Secondary Font: MD Primer
- **Weights Available**: Regular (400)
- **Usage**: Body text, descriptions, mobile interfaces
- **Line Height**: 1.5
- **Letter Spacing**: 0

### 3.2 Type Scale

#### Display/Hero Text
- **Size**: 80px
- **Font**: Google Sans Regular
- **Line Height**: Normal
- **Letter Spacing**: -0.1504px
- **Usage**: Page titles, hero sections

#### Heading 1
- **Size**: 40px
- **Font**: Google Sans Medium
- **Line Height**: 1.15
- **Letter Spacing**: -0.1504px
- **Usage**: Main section headings

#### Heading 2
- **Size**: 32px
- **Font**: Google Sans Medium
- **Line Height**: 1.15
- **Letter Spacing**: -0.1504px
- **Usage**: Subsection headings

#### Heading 3
- **Size**: 24px
- **Font**: Google Sans Medium
- **Line Height**: 1.15
- **Usage**: Card titles, component headers

#### Heading 4
- **Size**: 20px
- **Font**: Google Sans SemiBold
- **Line Height**: 1.15
- **Usage**: Small headers, emphasized text

#### Body Large
- **Size**: 24px
- **Font**: Google Sans Regular
- **Line Height**: 1.72
- **Letter Spacing**: -0.1504px
- **Color**: `#575757`
- **Usage**: Large body text, descriptions

#### Body Regular
- **Size**: 18px
- **Font**: Google Sans Regular
- **Line Height**: 1.72
- **Letter Spacing**: -0.1504px
- **Color**: `#575757` or `#6A6E73`
- **Usage**: Standard body text

#### Body Small
- **Size**: 16px
- **Font**: MD Primer Regular
- **Line Height**: 1.5
- **Usage**: Mobile body text, compact layouts

#### Caption
- **Size**: 14px
- **Font**: Google Sans Regular
- **Line Height**: 1.15
- **Usage**: Labels, captions, metadata

---

## 4. Spacing & Layout

### 4.1 8-Point Grid System

The design uses an 8-point grid system where all spacing and sizing increments are multiples of 8.

**Formula**: `8 × n` where n = 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, etc.

#### Common Spacing Values
- **4px** (8×0.5): Minimal spacing
- **8px** (8×1): Tight spacing
- **16px** (8×2): Default spacing
- **24px** (8×3): Card padding, element spacing
- **32px** (8×4): Section spacing
- **40px** (8×5): Medium gaps
- **48px** (8×6): Large gaps
- **56px** (8×7): Extra large gaps
- **64px** (8×8): Major section breaks
- **72px** (8×9): Very large spacing
- **80px** (8×10): Page padding

### 4.2 Container Spacing

- **Page Padding**: 80px (all sides)
- **Card Padding**: 24px, 48px depending on context
- **Element Gaps**: 16px, 24px, 32px, 48px, 80px
- **Section Breaks**: 80px, 112px

### 4.3 Component Spacing Examples

#### Card Component
- **Padding**: 24px
- **Internal Gap**: 16px between image and text
- **Text Gap**: 10px between text lines
- **Between Cards**: 48px horizontal gap

#### Example Measurements
- Card spacing between elements: 56px (8×7)
- Padding around content: 24px (8×3)
- Gap between text blocks: 16px (8×2)

---

## 5. Grid & Breakpoints

### 5.1 Responsive Breakpoints

The design system uses five breakpoint categories:

#### Extra Large (XL)
- **Range**: 1440px and above
- **Usage**: Large desktop displays

#### Large (L)
- **Range**: 1240px - 1440px
- **Max Width**: 1440px
- **Usage**: Standard desktop displays

#### Medium (M)
- **Range**: 905px - 1239px
- **Max Width**: 1239px and 905px
- **Usage**: Tablets, small desktops

#### Small (S)
- **Range**: 600px - 904px
- **Max Width**: 904px and 600px
- **Usage**: Large phones, small tablets

#### Extra Small (XS)
- **Range**: 0px - 599px
- **Max Width**: 599px and 320px
- **Usage**: Mobile phones

### 5.2 Container Widths

- **Full Width**: 1800px (for extra large displays)
- **Standard Width**: 1440px
- **Large**: 1280px
- **Medium**: 1239px and 905px
- **Small**: 904px and 600px
- **Extra Small**: 599px and 320px

---

## 6. Iconography

### 6.1 Icon Library

The design system includes a comprehensive icon set. All icons are designed at 20×20px or 24×24px base sizes.

#### Navigation Icons
- **arrow-down-02**: Dropdown indicators
- **arrow-up-02**: Sort ascending
- **arrow-left-01, arrow-left-02**: Back navigation
- **arrow-right-01, arrow-right-02**: Forward navigation
- **calendar-date**: Date selection
- **calendar**: Calendar views

#### UI Icons
- **task**: Task indicators
- **left-sidebar-grid**: Sidebar toggle
- **chart**: Analytics, statistics
- **chart-success**: Positive metrics
- **firstline**: Text formatting
- **external-drive**: External resources

#### Content Icons
- **ruler-pen**: Design tools
- **setting-2**: Settings/configuration
- **lifebuoy**: Help/support
- **trash**: Delete actions
- **add**: Create new items
- **note-1**: Notes, documents
- **document-text**: Text documents
- **document-text-2**: Alternative document icon

#### User Interface Icons
- **chatbox**: Messaging
- **bell**: Notifications
- **maximize-3, maximize-4**: Fullscreen modes
- **minimize-01**: Minimize windows
- **x-close**: Close dialogs
- **search**: Search functionality
- **search-zoom-in-1**: Zoom in
- **search-zoom-out-1**: Zoom out

#### Editing Icons
- **edit-2**: Edit actions
- **edit-01**: Alternative edit icon
- **card-edit**: Edit cards
- **filter**: Filter data
- **dots-vertical**: More options menu

#### Status Icons
- **eye**: View/visibility
- **danger**: Warning states
- **check**: Success, completion
- **tick-circle**: Confirmed status
- **Warning**: Alert state

#### User & Data Icons
- **user**: User profile
- **Users**: Multiple users
- **Active**: Active status
- **Admin**: Administrator
- **Estimates**: Estimates/quotes
- **Drawing**: Technical drawings
- **distributors**: Distributor management
- **Realtors**: Realtor management
- **price**: Pricing

#### Time & Activity Icons
- **clock**: Time tracking
- **timer-start**: Start timer
- **activity**: Activity logs
- **refresh-arrow-01**: Refresh/reload
- **refresh-ccw-01**: Refresh counter-clockwise

#### Communication Icons
- **call**: Phone calls
- **location**: Location data
- **export-arrow-01**: Export data
- **share-07**: Share content
- **import-arrow-01**: Import/download

#### Special Icons
- **dollar**: Financial data
- **flag**: Flags/markers
- **camera**: Camera/photos
- **ai assistant**: AI assistant feature (Vortex Assistant)

#### Utility Icons
- **arrow-down-04**: Download actions
- **qlementine-icons:drag-16**: Drag handles

### 6.2 Icon Usage Guidelines

- Icons should maintain consistent sizing within the same context
- Use 20×20px for inline icons
- Use 24×24px for larger touch targets and standalone icons
- Maintain proper spacing around icons (typically 8px or 16px)
- Icons should use the same color as accompanying text unless highlighting status

---

## 7. UI Components

### 7.1 Priority Indicators

#### States
- **Top**: High priority (3 filled indicators)
- **Medium**: Medium priority (2 filled indicators)
- **Low**: Low priority (1 filled indicator)
- **Unassigned**: No priority (3 unfilled indicators)

**Size**: 12×12px per indicator
**Gap**: 6px between indicators
**Container**: 36px height with 12px vertical padding, 6px horizontal padding

### 7.2 Progress Badges

#### States
- **Approved**: Green background `#EBF8DD`, green border `#78B927`, checkmark icon
- **In Progress**: Yellow background `#FFF0C5`, yellow border `#E0AC00`, clock icon
- **No Progress**: Gray state
- **Needs Review**: Status indicator
- **Paused**: Paused state
- **Needs Approval**: Pending approval

**Styling**:
- Border radius: 8px
- Padding: 6px vertical, 12px horizontal
- Gap: 6px between icon and text
- Font: MD Primer Regular, 16px
- Icon size: 18×18px

### 7.3 Chip Components

#### Design Token Chip
- **Border**: 1px solid `#292B2D`
- **Border Radius**: 4px
- **Padding**: 4px top, 6px bottom, 10px horizontal
- **Font**: Google Sans Regular, 18px
- **Line Height**: 1.72
- **Text Color**: `#292B2D`

#### Breakpoint Chip
- **Background**: `#D9D9D9`
- **Border**: 1px solid `#D9D9D9`
- **Border Radius**: 6px
- **Padding**: 10px vertical, 20px horizontal
- **Font**: Google Sans Regular/SemiBold, 18px-20px

#### Shortcut Chip
- **Background**: `#1A191D` (black)
- **Border Radius**: 10px
- **Padding**: 10px vertical, 17px horizontal
- **Font**: Google Sans Regular, 24px
- **Text Color**: White
- **Separator**: "+" symbol between keys

---

## 8. Accessibility Checklist

The design system adheres to WCAG 2.2 guidelines.

### 8.1 Level A Requirements

#### 1.1.1 Non-text Content (A)
Provide text alternatives for non-text content that serves the same purpose.

#### 1.2.1 Audio + Video-only (A)
Provide an alternative to video-only and audio-only content.

#### 1.2.2 Captions (A)
Provide captions for videos without audio.

#### 1.2.3 Audio Description or Media Alternative (A)
Provide audio description or text transcript for videos with sounds.

#### 1.3.1 Info + Relationships (A)
Content, structure, and relationships can be programmatically determined.

#### 1.3.2 Meaningful Sequence (A)
Present content in a meaningful order.

#### 1.3.3 Sensory Characteristics (A)
Instructions should not rely solely on sensory characteristics.

#### 1.4.1 Use of Color (A)
Don't present information that relies solely on color.

#### 1.4.2 Audio Control (A)
Don't play audio automatically.

#### 2.1.1 Keyboard (A)
All functionality is accessible by keyboard with no specific timings.

#### 2.1.2 No Keyboard Trap (A)
Users can navigate to and from all content using a keyboard.

#### 2.1.4 Character Key Shortcuts (A)
Allow users to turn off or remap single-key character shortcuts.

#### 2.2.1 Timing Adjustable (A)
Provide user controls to turn off, adjust or extend time limits.

#### 2.2.2 Pause, Stop, Hide (A)
Provide user controls to pause, stop, and hide moving and auto-updating content.

#### 2.3.1 Three Flashes or Below Threshold (A)
No content flashes more than three times per second.

#### 2.4.1 Bypass Blocks (A)
Provide a way for users to skip repeated blocks of content.

#### 2.4.2 Page Titled (A)
Use helpful and clear page titles.

#### 2.4.3 Focus Order (A)
Components receive focus in a logical sequence.

#### 2.4.4 Link Purpose (in Context) (A)
Every link's purpose is clear from its text or context.

#### 2.4.7 Focus Visible (A)
Keyboard focus is visible when used.

#### 2.4.13 Page Break Navigation (A)
Provide a way to navigate between page break locators.

#### 2.5.1 Pointer Gestures (A)
Multi-point and path-based gestures can be operated with a single pointer.

#### 2.5.2 Pointer Cancellation (A)
Functions don't complete on the down-click of a pointer.

#### 2.5.3 Label in Name (A)
Where a component has a text label, the name of the component also contains the text displayed.

#### 2.5.4 Motion Actuation (A)
Functions operated by motion can also be operated through an interface and responding to motion can be disabled.

#### 3.1.1 Language of Page (A)
Each webpage has a default human language assigned.

#### 3.2.1 On Focus (A)
Elements do not change when they receive focus.

#### 3.2.2 On Input (A)
Elements do not change when they receive input.

#### 3.2.6 Consistent Help (A)
Help options are presented in the same order.

#### 3.3.1 Error Identification (A)
Identify and describe input errors for users.

#### 3.3.2 Labels or Instructions (A)
Provide labels or instructions for user input.

#### 4.1.1 Parsing (A)
No major code errors.

#### 4.1.2 Name, Role, Value (A)
Build all elements for accessibility.

### 8.2 Level AA Requirements

#### 1.2.4 Captions (Live) (AA)
Add captions to live videos.

#### 1.2.5 Audio Description (Pre-recorded) (AA)
Provide audio descriptions for pre-recorded videos.

#### 1.3.4 Orientation (AA)
The website adapts to portrait and landscape views.

#### 1.3.5 Identify Input Purpose (AA)
The purpose of input fields must be programmatically determinable.

#### 1.4.3 Contrast (Minimum) (AA)
Contrast ratio between text and background is at least 4.5:1.

#### 1.4.4 Resize Text (AA)
Text can be resized to 200% without loss of content or function.

#### 1.4.5 Images of Text (AA)
Don't use images of text.

#### 1.4.10 Reflow (AA)
Content retains meaning and function without scrolling in two dimensions.

#### 1.4.11 Non-text Contrast (AA)
The contrast between UI components, graphics, and adjacent colors is at least 3:1.

#### 1.4.12 Text Spacing (AA)
Content and function retain meaning when users change elements of text spacing.

#### 1.4.13 Content on Hover or Focus (AA)
When hover or focus triggers content to appear, it is dismissible, hoverable, and persistent.

#### 2.4.5 Multiple Ways (AA)
Offer at least two ways to find pages on the website.

#### 2.4.6 Headings and Labels (AA)
Headings and labels describe topic or purpose.

#### 2.4.11 Focus Appearance (Minimum) (AA)
Focus indicators are clearly distinguishable when active.

#### 2.5.7 Dragging Movements (AA)
Functionality that uses dragging movements can be achieved with a single pointer without dragging.

#### 2.5.8 Target Size (Minimum) (AA)
The target size for pointer inputs is at least 24×24px.

#### 3.1.2 Language of Parts (AA)
Each part of a webpage has a default human language assigned.

#### 3.2.3 Consistent Navigation (AA)
Position menus and standard controls consistently.

#### 3.2.4 Consistent Identification (AA)
Identify components with the same functionality consistently.

#### 3.2.7 Visible Controls (AA)
Give users a way to identify controls without mouse hover or keyboard focus.

#### 3.3.3 Error Suggestion (AA)
Suggest corrections when users make mistakes.

#### 3.3.4 Error Prevention (Legal, Financial, Data) (AA)
Check, confirm, and allow reversal of pages that cause important commitments.

---

## 9. Design Tokens Summary

### Color Tokens
```
--colors-primary-teal-900: #008C96
--colors-primary-teal-800: #00ABB8
--colors-primary-teal-700: #23BFCA
--colors-primary-teal-600: #18CFDC
--colors-primary-teal-500: #2FCFDA
--colors-primary-teal-400: #63DBE3
--colors-primary-teal-300: #8DDDE2
--colors-primary-teal-200: #A8EBF0
--colors-primary-teal-100: #CBF3F6

--colors-primary-black-900: #1A191D
--colors-primary-black-800: #4C4E52
--colors-primary-black-700: #6A6E73
--colors-primary-black-600: #7F8387
--colors-primary-black-500: #989DA3
--colors-primary-black-400: #BCC0C4
--colors-primary-black-300: #D9D9D9
--colors-primary-black-200: #F5F6F7
--colors-primary-black-100: #FCFCFC

--colors-background-white: #FFFFFF
--colors-background-gray: #F3F4F6
--colors-background-blue-light: #EFF6FF
--colors-background-gray-light: #F9FAFB

--colors-success-300: #78B927
--colors-success-100: #EBF8DD

--colors-warning-400: #E0AC00
--colors-warning-100: #FFF0C5
```

### Spacing Tokens
```
--spacing-xs: 4px     /* 8×0.5 */
--spacing-sm: 8px     /* 8×1 */
--spacing-md: 16px    /* 8×2 */
--spacing-lg: 24px    /* 8×3 */
--spacing-xl: 32px    /* 8×4 */
--spacing-2xl: 48px   /* 8×6 */
--spacing-3xl: 64px   /* 8×8 */
--spacing-4xl: 80px   /* 8×10 */
```

### Border Radius Tokens
```
--radius-sm: 4px
--radius-md: 8px
--radius-lg: 16px
--radius-xl: 24px
```

### Typography Tokens
```
--font-family-primary: 'Google Sans', sans-serif
--font-family-secondary: 'MD Primer', sans-serif

--font-size-display: 80px
--font-size-h1: 40px
--font-size-h2: 32px
--font-size-h3: 24px
--font-size-h4: 20px
--font-size-body-lg: 24px
--font-size-body: 18px
--font-size-body-sm: 16px
--font-size-caption: 14px

--line-height-tight: 1.15
--line-height-normal: 1.5
--line-height-relaxed: 1.72
```

---

## 10. Implementation Notes

### 10.1 General Guidelines

1. **Always use the 8-point grid system** for spacing and sizing
2. **Maintain consistent color usage** across all UI components
3. **Follow accessibility guidelines** (WCAG 2.2 Level AA minimum)
4. **Use semantic HTML** with proper ARIA labels
5. **Ensure keyboard navigation** works for all interactive elements
6. **Test contrast ratios** for all text and UI components
7. **Responsive design** should adapt gracefully across all breakpoints

### 10.2 Component Implementation Priority

1. Color system and design tokens
2. Typography system
3. Spacing and layout grid
4. Basic UI components (buttons, inputs, cards)
5. Navigation components
6. Status indicators and badges
7. Icon integration
8. Advanced components (modals, dropdowns, etc.)

### 10.3 Testing Checklist

- [ ] Color contrast meets WCAG AA standards (4.5:1 for text, 3:1 for UI)
- [ ] All interactive elements have minimum 24×24px touch targets
- [ ] Keyboard navigation works throughout the interface
- [ ] Focus states are clearly visible
- [ ] Screen reader compatibility verified
- [ ] Responsive behavior tested across all breakpoints
- [ ] All icons have appropriate alt text or ARIA labels
- [ ] Forms have proper labels and error handling

---

## 11. Reference Links

- **WCAG 2.2 Guidelines**: https://www.w3.org/TR/2023/CRD-WCAG22-20230125/
- **8-Point Grid System**: Industry standard for digital design
- **Google Sans Font**: Primary brand typography

---

## Document Version

**Version**: 1.0
**Last Updated**: 2026-01-24
**Status**: Draft
**Prepared for**: Vortex Metal Manufacturing Implementation

---

## Notes for Developers

This document provides all necessary specifications to implement the Vortex design system without needing visual references. All measurements, colors, typography, spacing, and component specifications are defined in text format for easy reference and implementation.

When implementing:
1. Start with design tokens (colors, spacing, typography)
2. Build the base layout system using the 8-point grid
3. Create reusable components following the specifications
4. Test accessibility at each stage
5. Validate responsive behavior across all breakpoints

For questions or clarifications, refer to the specific section numbers in this document.
