# Edzy Assignment - Canteen Management System

A web application for managing student canteen orders and snacks. Built with Next.js, React, and TypeScript.

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Navigate to the project directory:

   ```bash
   cd EdzyAssignment
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Available Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm start      # Start production server
npm run lint   # Run linting checks
```

## Libraries Used

### Core Framework

- Next.js 16 - React framework
- React 19 - UI library
- TypeScript - Type safety

### UI & Styling

- Radix UI - Component library
- Tailwind CSS - Utility-first CSS framework
- lucide-react - Icon library

### Form Handling

- React Hook Form - Form state management
- @hookform/resolvers - Form validation

### Utilities

- date-fns - Date handling
- clsx - Class name utility
- Sonner - Toast notifications
- next-themes - Dark mode support

## Mock Data Approach

This application uses mock data stored in localStorage. No backend server is required.

### How It Works

1. **Seed Data** - Default snacks and students are loaded from `/services/api/index.ts`
2. **localStorage Storage** - Data is saved in the browser:
   - `canteen_orders` - Stores all orders
   - `canteen_students` - Stores student information

### Mock API Functions

Located in `/services/api/index.ts`:

- `getSnacks()` - Get all snacks
- `getStudents()` - Get all students
- `getStudentById(id)` - Get specific student
- `createStudent(input)` - Create new student
- `createOrder(...)` - Create new order

### Default Data

**Snacks (12 items)**

- Cheese Burger - $3.5
- Veggie Wrap - $2.8
- French Fries - $1.5
- Pizza Slice - $2.2
- And 8 more...

**Students (3 sample students)**

- Alice Johnson
- Bob Smith
- Chloe Davis

### Data Persistence

- Data persists across page reloads in the same browser session
- Hard refresh will reset to seed data
- Clear browser localStorage to reset the database

### To Use a Real Backend

Replace API functions in `/services/api/index.ts` with real API calls:

```typescript
export async function getStudents(): Promise<Student[]> {
  const response = await fetch(`${API_URL}/students`);
  return response.json();
}
```

## Project Structure

- `app/` - Next.js pages
- `components/` - React components
  - `ui/` - Radix UI based components
- `context/` - React Context for state management
- `services/api/` - API and data handling
- `types/` - TypeScript type definitions
- `lib/` - Utility functions

## Features

- Create and manage students
- Browse snacks menu
- Place and track orders
- View student spending history
- Automatic referral code generation
- Dark mode support
- Responsive design
- Toast notifications

## Notes

- The app simulates API delays (600ms) for realistic user experience
- All data is stored locally in the browser
- Perfect for prototyping and testing without a backend
