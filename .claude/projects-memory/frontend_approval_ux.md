---
name: Frontend approval UX improvements
description: Approval status tracking and edit-only button enable across Stages 2-5
type: feedback
---

## Pattern: Approval status + edit detection

Implemented across Stage 2 (PRD), Stage 3 (Market Research), Stage 4 (Synthesis).

**Why:** 
- PM visibility: Should see when a stage is already approved (green ✓ badge).
- Prevent accidents: Approve button disables unless user made edits — no accidental re-approval clicks.
- Clear messaging: Button text clarifies action scope ("Approve PRD", "Approve Market Research Reports", "Approve Synthesis").

**How to apply:**

For any stage page that has content needing PM approval:

1. Add state to track initial content when loaded:
   ```tsx
   const [content, setContent] = useState('')
   const [initialContent, setInitialContent] = useState('')
   ```

2. Set both when loading from SQLite or disk:
   ```tsx
   if (run?.prd) {
     setPrd(run.prd)
     setInitialPrd(run.prd)  // both same
     return
   }
   const loaded = await fetchContent()
   setContent(loaded)
   setInitialContent(loaded)  // both same
   ```

3. Detect changes and approval status:
   ```tsx
   const isEdited = content !== initialContent
   const isApproved = run?.stages?.[stageId] === 'approved'
   ```

4. Show approval badge in header:
   ```tsx
   {isApproved && (
     <span className="text-[11px] font-medium text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
       ✓ Approved
     </span>
   )}
   ```

5. Disable approve button if not edited:
   ```tsx
   disabled={!isEdited || !hasContent || saving}
   className={isEdited && hasContent && !saving ? 'bg-green-600...' : 'bg-gray-100...'}
   ```

**Tested:** Stage 2, 3, 4 all working. Button stays disabled on first load (no edits), enable after any change.

---

## Stage 5 deck filtering

Filter deck tabs to show only generated decks.

**Why:** Prevents empty tab clutter if future code allows partial deck generation or conditional deck types.

**How:**
```tsx
{DECK_TABS.filter(tab => decks.some(d => d.type === tab.type)).map(tab => ...)}
```

Fallback: If active deck becomes unavailable (shouldn't happen in normal flow):
```tsx
useEffect(() => {
  if (decks.length > 0 && !decks.find(d => d.type === activeDeckType)) {
    setActiveDeckType(decks[0].type)
  }
}, [decks, activeDeckType])
```