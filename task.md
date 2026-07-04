# SK Insurance Implementation Tasks

Here is the complete step-by-step checklist to transform the site from 0% to 100%.

- `[/]` **Phase 0: Planning & Setup**
  - `[x]` Finalize implementation plan.
  - `[x]` Create this exhaustive task list.

- `[ ]` **Phase 1: Core Logic & Database (`js/db.js` & `js/auth.js`)**
  - `[ ]` Modify `js/db.js`: Replace event-based data structures with policies, claims, and customers.
  - `[ ]` Modify `js/auth.js`: Remove student seeded data, update admin login to `ts`/`ts`, and rename roles (admin, customer, agent).

- `[ ]` **Phase 2: Global Styling (`css/styles.css` & `css/auth.css`)**
  - `[ ]` Apply professional insurance theme (Deep Blue, Clean White, Silver).
  - `[ ]` Update layout constraints and components for a premium look.
  - `[ ]` Re-skin authentication forms.

- `[ ]` **Phase 3: Authentication Portal (`auth.html`, `register.html`, `profile.html`)**
  - `[ ]` Rebrand login page to SK Insurance.
  - `[ ]` Update registration form (Customer vs Agent instead of Student vs Faculty).
  - `[ ]` Redesign user profile page to show policy summary and claim history.

- `[ ]` **Phase 4: Home Screen & Dashboard (`index.html`)**
  - `[ ]` Rebrand the logo, navigation bar, and footer globally.
  - `[ ]` Redesign the Hero Section (Focus on insurance, quotes, protection).
  - `[ ]` Add a Customer Dashboard to the home screen for logged-in users.
  - `[ ]` Replace "Event Categories" with "Insurance Products" (Auto, Health, Home, Life, Business).
  - `[ ]` Replace "Today's Events" with "Recent Claim Updates".

- `[ ]` **Phase 5: Policies & Products (`events.html` -> `policies.html`)**
  - `[ ]` Rename and redesign `events.html` to `policies.html`.
  - `[ ]` Rename and redesign `event-details.html` to `policy-details.html`.

- `[ ]` **Phase 6: Claims Management (`past-events.html` -> `claims.html`)**
  - `[ ]` Rename and redesign `past-events.html` to `claims.html`.
  - `[ ]` Ensure users can view their past and pending claims.

- `[ ]` **Phase 7: Get a Quote (`create-event.html` -> `quote.html`)**
  - `[ ]` Rename and redesign `create-event.html` to `quote.html`.
  - `[ ]` Build a premium calculation/request form.

- `[ ]` **Phase 8: Agent/Hospital Network (`participants.html` -> `network.html`)**
  - `[ ]` Rename and redesign `participants.html` to `network.html`.
  - `[ ]` List network hospitals, garages, and support agents.

- `[ ]` **Phase 9: Admin Panel Refactor (`admin/*`)**
  - `[ ]` Redesign `admin/dashboard.html` to show Insurance KPIs (Active Policies, Total Claims, Revenue).
  - `[ ]` Redesign `admin/users.html` to manage Customers and Agents.
  - `[ ]` Rename and update `admin/manage-events.html` to `admin/manage-policies.html`.
  - `[ ]` Rename and update `admin/add-event.html` to `admin/add-policy.html`.

- `[ ]` **Phase 10: Cleanup & Final Polish**
  - `[ ]` Remove unused university-specific files (e.g., `notifications.html`, `feedback.html` if obsolete).
  - `[ ]` Ensure all internal links work perfectly.
  - `[ ]` Create final `walkthrough.md` to demonstrate the new platform.
