import type { Snack, Student, Order, CreateStudentInput, CreateOrderInput } from "@/types";

// ─── Helpers ────────────────────────────────────────────────────────────────

function delay(ms = 600) {
  return new Promise((res) => setTimeout(res, ms));
}

function generateReferralCode(name: string): string {
  const prefix = name.slice(0, 3).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${suffix}`;
}

const ORDERS_KEY = "canteen_orders";
const STUDENTS_KEY = "canteen_students";

// ─── Seed Data ──────────────────────────────────────────────────────────────

const SEED_SNACKS: Snack[] = [
  { id: "s1", name: "Cheese Burger", price: 3.5, ordersCount: 42, emoji: "🍔", category: "Mains" },
  { id: "s2", name: "Veggie Wrap", price: 2.8, ordersCount: 31, emoji: "🌯", category: "Mains" },
  { id: "s3", name: "French Fries", price: 1.5, ordersCount: 87, emoji: "🍟", category: "Sides" },
  { id: "s4", name: "Apple Juice", price: 1.2, ordersCount: 65, emoji: "🍎", category: "Drinks" },
  { id: "s5", name: "Chocolate Muffin", price: 1.8, ordersCount: 54, emoji: "🧁", category: "Snacks" },
  { id: "s6", name: "Chicken Nuggets", price: 2.5, ordersCount: 73, emoji: "🍗", category: "Mains" },
  { id: "s7", name: "Fruit Salad", price: 2.0, ordersCount: 28, emoji: "🍓", category: "Sides" },
  { id: "s8", name: "Milk Carton", price: 0.9, ordersCount: 91, emoji: "🥛", category: "Drinks" },
  { id: "s9", name: "Granola Bar", price: 1.3, ordersCount: 47, emoji: "🌾", category: "Snacks" },
  { id: "s10", name: "Pizza Slice", price: 2.2, ordersCount: 60, emoji: "🍕", category: "Mains" },
  { id: "s11", name: "Orange Juice", price: 1.2, ordersCount: 39, emoji: "🍊", category: "Drinks" },
  { id: "s12", name: "Yoghurt Cup", price: 1.6, ordersCount: 22, emoji: "🥣", category: "Snacks" },
];

const SEED_STUDENTS: Student[] = [
  { id: "u1", name: "Alice Johnson", referralCode: "ALI-X9K2", totalSpent: 14.5, createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: "u2", name: "Bob Smith", referralCode: "BOB-3MWP", totalSpent: 8.2, createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: "u3", name: "Chloe Davis", referralCode: "CHL-7TZQ", totalSpent: 22.0, createdAt: new Date(Date.now() - 86400000 * 10).toISOString() },
];

// ─── Storage helpers ─────────────────────────────────────────────────────────

function getStudentsFromStorage(): Student[] {
  if (typeof window === "undefined") return SEED_STUDENTS;
  try {
    const raw = localStorage.getItem(STUDENTS_KEY);
    return raw ? JSON.parse(raw) : SEED_STUDENTS;
  } catch {
    return SEED_STUDENTS;
  }
}

function saveStudents(students: Student[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// ─── Snack counts cache (reflects placed orders) ─────────────────────────────

function getSnacksWithCounts(): Snack[] {
  const orders = getOrders();
  return SEED_SNACKS.map((snack) => {
    const extra = orders
      .filter((o) => o.snackId === snack.id)
      .reduce((sum, o) => sum + o.quantity, 0);
    return { ...snack, ordersCount: snack.ordersCount + extra };
  });
}

// ─── API ─────────────────────────────────────────────────────────────────────

export async function getSnacks(): Promise<Snack[]> {
  await delay();
  return getSnacksWithCounts();
}

export async function getStudents(): Promise<Student[]> {
  await delay();
  return getStudentsFromStorage();
}

export async function getStudentById(id: string): Promise<Student> {
  await delay(400);
  const students = getStudentsFromStorage();
  const student = students.find((s) => s.id === id);
  if (!student) throw new Error("Student not found");
  return student;
}

export async function createStudent(input: CreateStudentInput): Promise<Student> {
  await delay(500);
  const students = getStudentsFromStorage();
  const newStudent: Student = {
    id: `u${Date.now()}`,
    name: input.name.trim(),
    referralCode: generateReferralCode(input.name),
    totalSpent: 0,
    createdAt: new Date().toISOString(),
  };
  const updated = [...students, newStudent];
  saveStudents(updated);
  return newStudent;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  await delay(500);
  const snacks = getSnacksWithCounts();
  const snack = snacks.find((s) => s.id === input.snackId);
  if (!snack) throw new Error("Snack not found");

  const students = getStudentsFromStorage();
  const studentIdx = students.findIndex((s) => s.id === input.studentId);
  if (studentIdx === -1) throw new Error("Student not found");

  const payableAmount = snack.price * input.quantity;

  const newOrder: Order = {
    id: `o${Date.now()}`,
    studentId: input.studentId,
    snackId: input.snackId,
    snackName: snack.name,
    quantity: input.quantity,
    payableAmount,
    createdAt: new Date().toISOString(),
  };

  const orders = getOrders();
  saveOrders([...orders, newOrder]);

  const updatedStudents = [...students];
  updatedStudents[studentIdx] = {
    ...updatedStudents[studentIdx],
    totalSpent: parseFloat((updatedStudents[studentIdx].totalSpent + payableAmount).toFixed(2)),
  };
  saveStudents(updatedStudents);

  return newOrder;
}

export async function getOrdersByStudent(studentId: string): Promise<Order[]> {
  await delay(400);
  const orders = getOrders();
  return orders.filter((o) => o.studentId === studentId);
}
