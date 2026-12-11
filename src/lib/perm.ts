import type { Role } from '../types';

export const MODULES = [
  'dashboard', 'fabric', 'accessories', 'styles', 'cutting', 'line', 'finishing', 'packing',
  'store', 'delivery', 'costing', 'employees', 'attendance', 'leave', 'payroll', 'reports',
  'activity', 'users', 'settings',
] as const;
export type Module = (typeof MODULES)[number];

export const ROLES: Role[] = [
  'owner', 'store_keeper', 'cutting_manager', 'production_manager', 'line_supervisor',
  'finishing_officer', 'delivery_officer', 'hr_officer', 'accountant',
];

/** The owner sees every module. */
const FULL_VIEW: Role[] = ['owner'];

/** Stores, production, delivery and reports – but not salaries, HR or costing. */
const OPERATIONS: Module[] = [
  'dashboard', 'fabric', 'accessories', 'styles', 'cutting', 'line', 'finishing', 'packing',
  'store', 'delivery', 'reports',
];

const VIEW: Partial<Record<Role, Module[]>> = {
  store_keeper: OPERATIONS,
  cutting_manager: OPERATIONS,
  production_manager: OPERATIONS,
  line_supervisor: ['dashboard', 'styles', 'line'],
  finishing_officer: ['dashboard', 'styles', 'finishing', 'packing', 'store'],
  delivery_officer: ['dashboard', 'store', 'delivery'],
  hr_officer: ['dashboard', 'employees', 'attendance', 'leave', 'payroll'],
  accountant: ['dashboard', 'costing', 'payroll', 'delivery', 'reports'],
};

/** Modules where a role can add / change records. `styles` here = who may create style numbers. */
const EDIT: Record<Role, Module[]> = {
  owner: [...MODULES],
  store_keeper: ['fabric', 'accessories', 'store', 'delivery'],
  cutting_manager: ['styles', 'cutting'],
  production_manager: ['styles', 'cutting', 'line', 'finishing', 'packing'],
  line_supervisor: ['line'],
  finishing_officer: ['finishing', 'packing'],
  delivery_officer: ['delivery'],
  hr_officer: ['employees', 'attendance', 'leave', 'payroll'],
  accountant: ['costing'],
};

export const canView = (role: Role, m: Module) => FULL_VIEW.includes(role) || !!VIEW[role]?.includes(m);
export const canEdit = (role: Role, m: Module) => EDIT[role].includes(m);
