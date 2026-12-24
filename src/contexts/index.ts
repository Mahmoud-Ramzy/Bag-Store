/**
 * Minimal React Context providers module (Client-only).
 *
 * Architectural decision:
 * - No Redux or heavy global state libraries.
 * - Use React Context sparingly for genuinely global client UI state:
 *   - `CartProvider` (Phase 5): shopping cart state & drawer open/close state.
 *   - `StorePreferencesProvider` (future): locale/direction switcher when English launches.
 * - Server data belongs in Server Components, URL searchParams, and service calls.
 */

export {};
