# PROMPTS_USED.md

## AI Tools Used

* v0 by Vercel
* ChatGPT

---

## 1. Main App Generation Prompt (v0)

```
Build a modern, responsive school canteen ordering web app using Next.js (App Router) + TypeScript + Tailwind CSS.

App Overview:
This is a frontend prototype for a school canteen system where users can:
- View snacks
- Create students
- Place orders
- Track student spending and order history

Pages:
1. Snacks Page (/snacks)
- Display snack cards with name, price, orders count
- Order button opens modal with student selection and quantity (1–5)

2. Students Page (/students)
- List students with name, referral code, total spent
- View details button

3. Student Detail Page (/students/[id])
- Show student info and order history
- Option to place order

4. Create Student Page (/create-student)
- Form with name input and auto-generated referral code

State Management:
- Use React Context + useReducer
- Manage students, snacks, and orders globally

API Layer:
- Mock API using async functions:
  GET /snacks
  GET /students
  GET /students/:id
  POST /students
  POST /orders

Data Fetching:
- Use React Query for fetching, caching, loading and error states

Components:
- SnackCard
- StudentListItem
- OrderModal
- OrderForm
- Navbar
- Loader
- ErrorMessage
- EmptyState

UI/UX:
- Responsive Tailwind CSS design
- Proper loading, error, and empty states

Persistence:
- Store recent orders in localStorage

Folder Structure:
- app/
- components/
- context/
- reducers/
- services/api/
- hooks/
- types/

Ensure clean, modular, reusable, and scalable code.
```

---

## 2. Refinement Prompt (React Context Emphasis)

```
Modify the implementation to strictly use React Context API with useReducer for global state management instead of external state libraries.

Create separate contexts for:
- Students
- Snacks
- Orders

Ensure proper separation of concerns and predictable state updates using reducers.
```

---

## 3. UI/UX Improvement Prompt

```
Improve the UI using Tailwind CSS with a clean and modern design.

Add:
- Loading skeletons or spinners
- Error states with proper messaging
- Empty states for no data
- Responsive layout for mobile, tablet, and desktop

Ensure good spacing, typography, and visual hierarchy.
```

---

## 4. Form Handling Prompt

```
Implement forms using React Hook Form with validation.

Requirements:
- Validate required fields
- Show error messages
- Optimize performance using controlled/uncontrolled inputs properly
```

---

## 5. API Simulation Prompt

```
Simulate backend APIs using async functions with delays to mimic real-world latency.

Ensure:
- Proper error handling
- Integration with React Query
- Clean separation of API logic in services/api folder
```

---

## Notes

* Mock APIs were used to simulate backend behavior.
* Focus was on frontend architecture, state management, and UI/UX.
* React Query was used for efficient data fetching and caching.
* React Context + useReducer was used for global state management.
