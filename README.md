# Om Sisi Admin Dashboard

A professional web administration interface for the Om Sisi storytelling platform, built with React, Node.js (tRPC), and MySQL/TiDB.

## Overview

Om Sisi is an interactive storytelling application for children that allows parents to create personalized stories in multiple languages (Arabic, French, English). This admin dashboard provides comprehensive management tools for administrators to oversee parent accounts, child profiles, subscriptions, and payments.

## Features

### Dashboard
- Real-time statistics showing total parents, premium accounts, revenue, and free accounts
- Recent parents list with subscription status
- Available subscription plans overview

### Parent Management
- View all parent accounts with detailed information
- Create new parent accounts with subscription assignment
- Edit parent information and subscription type
- Delete parent accounts with confirmation
- Filter and search parent accounts
- Manage maximum children limit per account

### Children Management
- View all child profiles organized by parent
- Create new child profiles with avatar, age, and language preferences
- Edit child information
- Delete child profiles
- Filter children by parent, age, and preferred language
- Support for three languages: Arabic, French, English

### Subscription Management
- View all subscription plans (Free and Premium)
- Create and edit subscription plans
- Configure plan features:
  - Maximum number of children
  - Maximum stories per day
  - Audio and illustration support
  - Pricing and duration
- Display plan details in card format

### Payment Management
- View all payment transactions
- Filter payments by status (Pending, Completed, Failed, Refunded)
- Search payments by parent email
- Display payment details including:
  - Amount and currency
  - Payment method (Card, PayPal, Bank Transfer)
  - Transaction date and ID
  - Payment status
- Calculate total revenue from completed payments
- View transaction details in modal dialog

## Technology Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling with OKLCH color format
- **shadcn/ui** - Component library
- **tRPC** - End-to-end type-safe API
- **Wouter** - Lightweight routing

### Backend
- **Node.js** - Runtime environment
- **Express 4** - Web framework
- **tRPC 11** - RPC framework
- **Drizzle ORM** - Database toolkit
- **MySQL/TiDB** - Database

### Authentication
- **Manus OAuth** - Secure authentication
- **JWT** - Session management
- **bcrypt** - Password hashing

## Project Structure

```
om_sisi_admin/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── ParentsManagement.tsx
│   │   │   ├── ChildrenManagement.tsx
│   │   │   ├── SubscriptionsManagement.tsx
│   │   │   └── PaymentsManagement.tsx
│   │   ├── components/
│   │   ├── lib/
│   │   │   └── trpc.ts
│   │   ├── App.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── db.ts
│   ├── routers.ts
│   └── _core/
├── drizzle/
│   ├── schema.ts
│   └── migrations/
└── package.json
```

## Database Schema

### Users Table
- Core authentication table with Manus OAuth integration
- Supports admin role assignment

### Parents Table
- Parent account information
- Subscription type (free/premium)
- Maximum children limit
- Account status (active/suspended/deleted)

### Children Table
- Child profile information
- Parent reference
- Age and language preferences
- Avatar emoji

### Subscription Plans Table
- Plan configuration (free/premium)
- Feature limits (max children, stories per day)
- Audio and illustration support flags
- Pricing and duration

### Parent Subscriptions Table
- Links parents to subscription plans
- Tracks subscription dates and status

### Payments Table
- Payment transaction records
- Amount, currency, and payment method
- Transaction status and ID
- Payment date tracking

### Stories Table
- Story records with content and metadata
- Character, location, and value information
- Multi-language support
- Audio and illustration URLs

### Usage Stats Table
- Tracks story generation statistics
- Daily and total story counts
- Language preferences

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Setup database
pnpm db:push

# Start development server
pnpm dev
```

### Environment Variables

Required environment variables are automatically injected:
- `DATABASE_URL` - MySQL/TiDB connection string
- `JWT_SECRET` - Session signing secret
- `VITE_APP_ID` - Manus OAuth application ID
- `OAUTH_SERVER_URL` - OAuth backend URL
- `VITE_OAUTH_PORTAL_URL` - OAuth login portal URL

## API Endpoints

All API endpoints are accessible through tRPC procedures under `/api/trpc`:

### Parents
- `parents.list` - Get all parents
- `parents.getById` - Get parent by ID
- `parents.create` - Create new parent
- `parents.update` - Update parent information
- `parents.delete` - Delete parent

### Children
- `children.listByParent` - Get children by parent ID
- `children.getById` - Get child by ID
- `children.create` - Create new child
- `children.update` - Update child information
- `children.delete` - Delete child

### Subscriptions
- `subscriptions.listPlans` - Get all subscription plans
- `subscriptions.getPlanById` - Get plan by ID
- `subscriptions.createPlan` - Create new plan
- `subscriptions.updatePlan` - Update plan

### Payments
- `payments.list` - Get all payments
- `payments.listByParent` - Get payments by parent ID
- `payments.create` - Create new payment
- `payments.update` - Update payment status

### Stories
- `stories.listByChild` - Get stories by child ID
- `stories.listAll` - Get all stories
- `stories.create` - Create new story

## Design System

### Color Palette (OKLCH Format)
- **Primary (Teal)**: `oklch(0.55 0.15 200)` - Main action buttons and accents
- **Background**: `oklch(0.92 0.02 70)` - Light beige for main background
- **Card**: `oklch(1 0 0)` - Pure white for cards
- **Foreground**: `oklch(0.20 0.02 70)` - Dark brown for text
- **Muted**: `oklch(0.85 0.02 70)` - Light gray for secondary elements

### Typography
- **Headings**: Bold, clear hierarchy
- **Body**: Clean sans-serif (Tailwind default)
- **Radius**: 0.75rem for consistent rounded corners

## Features Implementation Status

### Completed
- ✅ Database schema and migrations
- ✅ Backend tRPC routers for all entities
- ✅ Dashboard with key statistics
- ✅ Parent management (CRUD operations)
- ✅ Children management with parent filtering
- ✅ Subscription plan management
- ✅ Payment transaction tracking
- ✅ Responsive design
- ✅ Authentication and authorization
- ✅ Om Sisi brand color scheme

### In Progress
- 🔄 Advanced analytics and reporting
- 🔄 Child limit validation
- 🔄 Payment status updates

### Planned
- 📋 Export functionality for reports
- 📋 Advanced filtering and search
- 📋 Bulk operations
- 📋 Email notifications
- 📋 Activity logging and audit trail

## Security Features

- **Authentication**: Manus OAuth with JWT sessions
- **Authorization**: Role-based access control (admin/user)
- **Password Security**: bcrypt hashing for parent passwords
- **Data Protection**: HTTPS enforced
- **Input Validation**: Server-side validation on all inputs
- **SQL Injection Prevention**: Drizzle ORM parameterized queries

## Performance Considerations

- **Lazy Loading**: Pages load on demand
- **Optimistic Updates**: Instant UI feedback for mutations
- **Caching**: tRPC query caching with invalidation
- **Pagination**: Ready for implementation on large datasets
- **Database Indexing**: Optimized schema for common queries

## Deployment

The application is ready for deployment to production:

1. Create a checkpoint using the Management UI
2. Click the Publish button to deploy
3. The application will be available at your custom domain

## Support and Documentation

For more information about the Om Sisi project, refer to:
- Cahier de Charges (Project Requirements)
- Mobile app design references
- API documentation in the code comments

## License

This project is part of the Om Sisi initiative to promote children's storytelling and cultural heritage.

---

**Last Updated**: November 2025
**Version**: 1.0.0
