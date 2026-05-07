/**
 * Mock API Service for Frontend Testing
 * Intercepts API calls and returns mock data
 */

import type { AuthUser } from "@/store/authStore";

// ── Mock Data ─────────────────────────────────────────────────────────────────

export const MOCK_USER: AuthUser = {
  id: "user-001",
  email: "admin@docvault.local",
  first_name: "Admin",
  last_name: "User",
  job_description: "System Administrator",
  is_staff: true,
  has_admin_access: true,
  group_names: ["Administrators", "Document Managers"],
  mfa_enabled: false,
  must_change_password: false,
  department: { id: "dept-001", name: "IT Department" },
};

export const MOCK_DEPARTMENTS = [
  { id: "dept-001", name: "IT Department", code: "IT" },
  { id: "dept-002", name: "Human Resources", code: "HR" },
  { id: "dept-003", name: "Finance", code: "FIN" },
  { id: "dept-004", name: "Legal", code: "LEG" },
  { id: "dept-005", name: "Operations", code: "OPS" },
];

export const MOCK_DOCUMENT_TYPES = [
  { id: "type-001", name: "Contract", code: "CONTRACT", requires_approval: true, default_retention_days: 2555 },
  { id: "type-002", name: "Invoice", code: "INVOICE", requires_approval: true, default_retention_days: 2555 },
  { id: "type-003", name: "Policy", code: "POLICY", requires_approval: true, default_retention_days: 3650 },
  { id: "type-004", name: "Report", code: "REPORT", requires_approval: false, default_retention_days: 1825 },
  { id: "type-005", name: "Memo", code: "MEMO", requires_approval: false, default_retention_days: 365 },
  { id: "type-006", name: "Manual", code: "MANUAL", requires_approval: false, default_retention_days: 3650 },
];

export const MOCK_DOCUMENTS = [
  {
    id: "doc-001",
    title: "Q1 Financial Report 2024",
    reference_number: "DOC-2024-001",
    description: "Quarterly financial report for Q1 2024",
    document_type: MOCK_DOCUMENT_TYPES[3],
    owner: MOCK_USER,
    department: MOCK_DEPARTMENTS[2],
    status: "approved",
    current_version: 2,
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-02-01T14:20:00Z",
    is_self_upload: false,
  },
  {
    id: "doc-002",
    title: "Employee Handbook 2024",
    reference_number: "DOC-2024-002",
    description: "Updated employee handbook with new policies",
    document_type: MOCK_DOCUMENT_TYPES[2],
    owner: MOCK_USER,
    department: MOCK_DEPARTMENTS[1],
    status: "pending",
    current_version: 1,
    created_at: "2024-01-20T09:00:00Z",
    updated_at: "2024-01-20T09:00:00Z",
    is_self_upload: false,
  },
  {
    id: "doc-003",
    title: "Vendor Agreement - TechCorp",
    reference_number: "DOC-2024-003",
    description: "Service agreement with TechCorp Ltd",
    document_type: MOCK_DOCUMENT_TYPES[0],
    owner: MOCK_USER,
    department: MOCK_DEPARTMENTS[3],
    status: "draft",
    current_version: 1,
    created_at: "2024-02-01T11:45:00Z",
    updated_at: "2024-02-01T11:45:00Z",
    is_self_upload: true,
  },
  {
    id: "doc-004",
    title: "Monthly Expense Report - January",
    reference_number: "DOC-2024-004",
    description: "January 2024 expense report",
    document_type: MOCK_DOCUMENT_TYPES[1],
    owner: MOCK_USER,
    department: MOCK_DEPARTMENTS[2],
    status: "approved",
    current_version: 1,
    created_at: "2024-02-05T08:30:00Z",
    updated_at: "2024-02-10T16:00:00Z",
    is_self_upload: true,
  },
  {
    id: "doc-005",
    title: "IT Security Policy",
    reference_number: "DOC-2024-005",
    description: "Updated IT security and access control policy",
    document_type: MOCK_DOCUMENT_TYPES[2],
    owner: MOCK_USER,
    department: MOCK_DEPARTMENTS[0],
    status: "in_review",
    current_version: 3,
    created_at: "2024-01-10T14:00:00Z",
    updated_at: "2024-02-15T10:30:00Z",
    is_self_upload: false,
  },
];

export const MOCK_WORKFLOW_TASKS = [
  {
    id: "task-001",
    document: MOCK_DOCUMENTS[1],
    step_name: "Manager Approval",
    assigned_to: MOCK_USER,
    status: "pending",
    due_date: "2024-02-28T17:00:00Z",
    created_at: "2024-01-20T09:00:00Z",
  },
  {
    id: "task-002",
    document: MOCK_DOCUMENTS[4],
    step_name: "Final Review",
    assigned_to: MOCK_USER,
    status: "pending",
    due_date: "2024-02-20T17:00:00Z",
    created_at: "2024-02-15T10:30:00Z",
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "notif-001",
    notification_type: "workflow",
    title: "New Document Pending Approval",
    message: "Employee Handbook 2024 requires your approval",
    link: "/documents/doc-002",
    is_read: false,
    created_at: "2024-02-15T10:00:00Z",
  },
  {
    id: "notif-002",
    notification_type: "document",
    title: "Document Approved",
    message: "Q1 Financial Report 2024 has been approved",
    link: "/documents/doc-001",
    is_read: true,
    created_at: "2024-02-01T14:20:00Z",
  },
  {
    id: "notif-003",
    notification_type: "system",
    title: "Welcome to DocVault",
    message: "Your account has been set up successfully",
    link: "/profile",
    is_read: true,
    created_at: "2024-01-15T08:00:00Z",
  },
];

export const MOCK_USERS = [
  MOCK_USER,
  {
    id: "user-002",
    email: "john.doe@docvault.local",
    first_name: "John",
    last_name: "Doe",
    job_description: "HR Manager",
    is_staff: false,
    has_admin_access: false,
    group_names: ["HR Team"],
    mfa_enabled: true,
    must_change_password: false,
    department: MOCK_DEPARTMENTS[1],
  },
  {
    id: "user-003",
    email: "jane.smith@docvault.local",
    first_name: "Jane",
    last_name: "Smith",
    job_description: "Finance Director",
    is_staff: false,
    has_admin_access: true,
    group_names: ["Finance Team", "Approvers"],
    mfa_enabled: true,
    must_change_password: false,
    department: MOCK_DEPARTMENTS[2],
  },
];

export const MOCK_GROUPS = [
  { id: "group-001", name: "Administrators", description: "System administrators with full access", member_count: 2 },
  { id: "group-002", name: "Document Managers", description: "Users who can manage documents", member_count: 5 },
  { id: "group-003", name: "HR Team", description: "Human Resources department team", member_count: 8 },
  { id: "group-004", name: "Finance Team", description: "Finance department team", member_count: 6 },
  { id: "group-005", name: "Approvers", description: "Users with document approval rights", member_count: 10 },
];

export const MOCK_WORKFLOW_TEMPLATES = [
  {
    id: "template-001",
    name: "Standard Approval",
    code: "STD_APPROVAL",
    description: "Standard two-step approval workflow",
    is_active: true,
    steps: [
      { id: "step-001", order_index: 1, name: "Manager Review", step_type: "approval" },
      { id: "step-002", order_index: 2, name: "Final Approval", step_type: "approval" },
    ],
  },
  {
    id: "template-002",
    name: "Contract Approval",
    code: "CONTRACT_APPROVAL",
    description: "Multi-step approval for contracts",
    is_active: true,
    steps: [
      { id: "step-003", order_index: 1, name: "Legal Review", step_type: "review" },
      { id: "step-004", order_index: 2, name: "Finance Review", step_type: "review" },
      { id: "step-005", order_index: 3, name: "Executive Approval", step_type: "approval" },
    ],
  },
];

export const MOCK_AUDIT_LOGS = [
  {
    id: "audit-001",
    user: MOCK_USER,
    action: "document.create",
    target_type: "document",
    target_id: "doc-001",
    description: "Created document: Q1 Financial Report 2024",
    ip_address: "192.168.1.100",
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "audit-002",
    user: MOCK_USER,
    action: "document.approve",
    target_type: "document",
    target_id: "doc-001",
    description: "Approved document: Q1 Financial Report 2024",
    ip_address: "192.168.1.100",
    created_at: "2024-02-01T14:20:00Z",
  },
  {
    id: "audit-003",
    user: MOCK_USERS[1],
    action: "user.login",
    target_type: "user",
    target_id: "user-002",
    description: "User logged in",
    ip_address: "192.168.1.105",
    created_at: "2024-02-15T08:00:00Z",
  },
];

// ── Dashboard Stats ───────────────────────────────────────────────────────────

export const MOCK_DASHBOARD_STATS = {
  total_documents: 156,
  pending_approval: 12,
  approved_this_month: 34,
  my_documents: 23,
  recent_activity: MOCK_AUDIT_LOGS.slice(0, 5),
  documents_by_type: MOCK_DOCUMENT_TYPES.map((type, i) => ({
    type: type.name,
    count: Math.floor(Math.random() * 50) + 10,
  })),
  documents_by_status: [
    { status: "draft", count: 15 },
    { status: "pending", count: 12 },
    { status: "in_review", count: 8 },
    { status: "approved", count: 98 },
    { status: "rejected", count: 5 },
    { status: "archived", count: 18 },
  ],
};

// ── Mock Response Helpers ─────────────────────────────────────────────────────

export const mockDelay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockResponse = <T>(data: T, delay = 300) => 
  mockDelay(delay).then(() => ({ data }));

export const mockPaginatedResponse = <T>(items: T[], page = 1, pageSize = 10) => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    results: items.slice(start, end),
    count: items.length,
    next: end < items.length ? `?page=${page + 1}` : null,
    previous: page > 1 ? `?page=${page - 1}` : null,
  };
};
