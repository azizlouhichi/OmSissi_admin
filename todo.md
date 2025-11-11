# Om Sisi Admin Dashboard - TODO

## Phase 1: Architecture & Schema Setup
- [x] Design database schema (parents, children, subscriptions, payments, stories, usage_stats)
- [x] Create Drizzle ORM schema with all tables and relationships
- [x] Setup database migrations
- [ ] Create seed data for testing

## Phase 2: Backend Development (tRPC Routers)
- [x] Create parent management router (list, create, update, delete, get children)
- [x] Create children management router (list, create, update, delete by parent)
- [x] Create subscription management router (list plans, update limits, view history)
- [x] Create payment management router (list transactions, view history)
- [x] Create usage statistics router (get stats by parent/child, generate reports)
- [ ] Create admin authentication and authorization middleware
- [ ] Add validation for child limits based on subscription type

## Phase 3: Frontend - Dashboard Layout
- [x] Setup responsive dashboard layout with sidebar navigation
- [x] Create main dashboard page with key statistics
- [x] Setup routing structure for all admin sections
- [x] Implement color scheme from mobile app (beige/tan background, teal buttons, brown accents)

## Phase 4: Frontend - Parent Management
- [x] Create parents list page with table view
- [x] Implement parent creation modal/form
- [x] Implement parent edit functionality
- [x] Implement parent deletion with confirmation
- [ ] Add search and filtering for parents list
- [ ] Display associated children for each parent

## Phase 5: Frontend - Children Management
- [x] Create children list page with filtering options
- [x] Implement child creation form (with parent selection)
- [x] Implement child edit functionality
- [x] Implement child deletion with confirmation
- [x] Add filters by parent, age, language
- [ ] Display usage statistics per child

## Phase 6: Frontend - Subscription Management
- [x] Create subscription plans management page
- [x] Display plan details (max_children, max_stories_per_day, price)
- [x] Implement plan creation/editing
- [ ] Create parent subscription assignment interface
- [ ] Display subscription status and expiry dates
- [ ] Implement manual renewal functionality

## Phase 7: Frontend - Payment Management
- [x] Create payments history page
- [x] Display payment details (amount, method, date, status)
- [x] Implement payment filtering and search
- [ ] Create payment status update interface
- [ ] Generate payment reports

## Phase 8: Frontend - Analytics & Reports
- [ ] Create analytics dashboard with charts
- [ ] Display total users, children, stories generated metrics
- [ ] Show subscription distribution (free vs premium)
- [ ] Display language usage statistics
- [ ] Create exportable reports

## Phase 9: UI Polish & Styling
- [ ] Apply consistent styling across all pages
- [ ] Implement responsive design for mobile/tablet
- [ ] Add loading states and skeletons
- [ ] Add error handling and user feedback
- [ ] Implement empty states

## Phase 10: Testing & Deployment
- [x] Test all CRUD operations
- [x] Test authentication and authorization
- [ ] Test validation rules (child limits)
- [x] Test responsive design
- [ ] Create checkpoint for deployment
- [ ] Deploy to production

## Design Reference
- **Color Palette**: Beige/tan background (#E8D5B7), Teal buttons (#1B8B8B), Brown accents (#6B5344), White cards
- **Typography**: Bold headings, clear sans-serif for body text
- **Icons**: Simple, friendly icons matching mobile app style
- **Components**: Rounded corners, soft shadows, clear spacing
