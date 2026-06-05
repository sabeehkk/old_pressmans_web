

## Plan: Dynamic region colors for Menu section headers

Update the "What We Offer" and "BROWSE BY CATEGORY" text in `src/pages/Menu.tsx` to use region-based colors:
- **India:** Green `#134413`
- **Dubai:** Brown `#582414`

### Changes in `src/pages/Menu.tsx`:
1. Import `useRegion` from `@/contexts/RegionContext`
2. Define `brandColor` based on region
3. Apply `brandColor` via inline `style` to:
   - "What We Offer" italic subtitle
   - "BROWSE BY CATEGORY" heading
   - The dot divider element
   - "Category" label and category name heading in the items view
   - Back button text color

All currently hardcoded `text-[#582414]` references in the section headers will be replaced with the dynamic color.

