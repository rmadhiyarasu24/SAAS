import { Employee, HumanHandoffItem, HandoffStatus } from '../types';
import { initialEmployees, initialHandoffs } from '../data/mockData';

const HANDOFFS_STORAGE_KEY = 'saas_handoffs_v2';
const EMPLOYEES_STORAGE_KEY = 'saas_employees_v2';

function loadHandoffs(): HumanHandoffItem[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(HANDOFFS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load handoffs from storage:', e);
  }
  return [...initialHandoffs];
}

function saveHandoffs(list: HumanHandoffItem[]) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(HANDOFFS_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn('Failed to save handoffs to storage:', e);
  }
}

function loadEmployees(): Employee[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load employees from storage:', e);
  }
  return [...initialEmployees];
}

function saveEmployees(list: Employee[]) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn('Failed to save employees to storage:', e);
  }
}

let employeesState: Employee[] = loadEmployees();
let handoffsState: HumanHandoffItem[] = loadHandoffs();

const delay = (ms: number = 100) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getEmployees(): Promise<Employee[]> {
  await delay(80);
  return [...employeesState];
}

export async function getHandoffs(statusFilter?: 'ALL' | HandoffStatus): Promise<HumanHandoffItem[]> {
  await delay(80);
  if (!statusFilter || statusFilter === 'ALL') {
    return [...handoffsState];
  }
  return handoffsState.filter((h) => h.status === statusFilter);
}

export async function assignHandoff(handoffId: string, employeeId: string): Promise<HumanHandoffItem> {
  await delay(100);
  const employee = employeesState.find((e) => e.id === employeeId);
  const handoffIndex = handoffsState.findIndex((h) => h.id === handoffId);

  if (handoffIndex === -1) throw new Error('Handoff not found');

  handoffsState[handoffIndex] = {
    ...handoffsState[handoffIndex],
    assignedEmployeeId: employeeId,
    assignedEmployeeName: employee ? employee.name : 'Assigned Rep',
    status: 'Assigned',
  };

  saveHandoffs(handoffsState);
  return handoffsState[handoffIndex];
}

export async function resolveHandoff(handoffId: string, notes?: string): Promise<HumanHandoffItem> {
  await delay(100);
  const handoffIndex = handoffsState.findIndex((h) => h.id === handoffId);
  if (handoffIndex === -1) throw new Error('Handoff not found');

  handoffsState[handoffIndex] = {
    ...handoffsState[handoffIndex],
    status: 'Resolved',
    unclearNotes: notes ? `${handoffsState[handoffIndex].unclearNotes} (Resolution: ${notes})` : handoffsState[handoffIndex].unclearNotes,
  };

  saveHandoffs(handoffsState);
  return handoffsState[handoffIndex];
}

export async function addHandoff(handoffData: Partial<HumanHandoffItem>): Promise<HumanHandoffItem> {
  await delay(100);
  const now = new Date();
  const newHandoff: HumanHandoffItem = {
    id: `handoff-${Date.now()}`,
    conversationId: handoffData.conversationId || `conv-${Date.now()}`,
    customerName: handoffData.customerName || 'Customer',
    channel: handoffData.channel || 'voice',
    language: handoffData.language || 'Tamil',
    confidenceScore: handoffData.confidenceScore || 44,
    confidenceLabel: 'Low',
    reason: handoffData.reason || 'Unclear audio acoustic distortion',
    date: 'Today',
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: 'Waiting for Review',
    assignedEmployeeId: handoffData.assignedEmployeeId,
    assignedEmployeeName: handoffData.assignedEmployeeName,
    audioSnippetText: handoffData.audioSnippetText || 'Audio could not be transcribed reliably.',
    unclearNotes:
      handoffData.unclearNotes ||
      'Several parts of the recording could not be reliably transcribed. SAAS will not guess what the customer said.',
  };

  handoffsState = [newHandoff, ...handoffsState];
  saveHandoffs(handoffsState);
  return newHandoff;
}

export async function addEmployee(employeeData: Partial<Employee>): Promise<Employee> {
  await delay(100);
  const newEmp: Employee = {
    id: `emp-${Date.now()}`,
    name: employeeData.name || 'New Employee',
    role: employeeData.role || 'Sales Representative',
    department: employeeData.department || 'Sales',
    languages: employeeData.languages || ['English'],
    status: employeeData.status || 'Available',
    activeHandoffsCount: 0,
    avatarUrl: employeeData.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  };
  employeesState = [...employeesState, newEmp];
  saveEmployees(employeesState);
  return newEmp;
}

export async function updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee> {
  await delay(100);
  const index = employeesState.findIndex((e) => e.id === id);
  if (index === -1) throw new Error('Employee not found');
  employeesState[index] = { ...employeesState[index], ...updates };
  saveEmployees(employeesState);
  return employeesState[index];
}

export async function deleteEmployee(id: string): Promise<boolean> {
  await delay(100);
  employeesState = employeesState.filter((e) => e.id !== id);
  saveEmployees(employeesState);
  return true;
}
