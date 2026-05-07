/**
 * Mock Adapter - Intercepts API calls when VITE_USE_MOCK=true
 */

import type { AxiosInstance } from "axios";
import {
  MOCK_USER,
  MOCK_DEPARTMENTS,
  MOCK_DOCUMENT_TYPES,
  MOCK_DOCUMENTS,
  MOCK_WORKFLOW_TASKS,
  MOCK_NOTIFICATIONS,
  MOCK_USERS,
  MOCK_GROUPS,
  MOCK_WORKFLOW_TEMPLATES,
  MOCK_AUDIT_LOGS,
  MOCK_DASHBOARD_STATS,
  mockDelay,
  mockPaginatedResponse,
} from "./mockApi";

const MOCK_TOKENS = {
  access: "mock-access-token-xyz123",
  refresh: "mock-refresh-token-abc456",
};

type MockHandler = {
  match: (url: string, method: string) => boolean;
  handler: (url: string, data?: any, params?: any) => Promise<any>;
};

const mockHandlers: MockHandler[] = [
  // ── Auth ────────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/auth/login/") && method === "post",
    handler: async (_, data) => {
      await mockDelay(500);
      // Accept any credentials for demo
      if (data?.email && data?.password) {
        return { 
          data: { 
            ...MOCK_TOKENS, 
            user: MOCK_USER,
            requires_otp: false, // Skip OTP for mock
          } 
        };
      }
      throw { response: { status: 401, data: { detail: "Invalid credentials" } } };
    },
  },
  {
    match: (url, method) => url.includes("/auth/verify-otp/") && method === "post",
    handler: async () => {
      await mockDelay(300);
      return { data: { ...MOCK_TOKENS, user: MOCK_USER } };
    },
  },
  {
    match: (url, method) => url.includes("/auth/me/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_USER };
    },
  },
  {
    match: (url, method) => url.includes("/auth/change-password/") && method === "post",
    handler: async () => {
      await mockDelay(400);
      return { data: { detail: "Password changed successfully" } };
    },
  },
  {
    match: (url, method) => url.includes("/token/refresh/") && method === "post",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_TOKENS };
    },
  },

  // ── Documents ───────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.match(/\/documents\/$/) && method === "get",
    handler: async (_, __, params) => {
      await mockDelay(300);
      let docs = [...MOCK_DOCUMENTS];
      if (params?.is_self_upload === true || params?.is_self_upload === "true") {
        docs = docs.filter(d => d.is_self_upload);
      } else if (params?.is_self_upload === false || params?.is_self_upload === "false") {
        docs = docs.filter(d => !d.is_self_upload);
      }
      if (params?.status) {
        docs = docs.filter(d => d.status === params.status);
      }
      return { data: mockPaginatedResponse(docs) };
    },
  },
  {
    match: (url, method) => url.match(/\/documents\/[^/]+\/$/) && method === "get",
    handler: async (url) => {
      await mockDelay(200);
      const id = url.match(/\/documents\/([^/]+)\//)?.[1];
      const doc = MOCK_DOCUMENTS.find(d => d.id === id);
      if (doc) return { data: doc };
      throw { response: { status: 404, data: { detail: "Document not found" } } };
    },
  },
  {
    match: (url, method) => url.match(/\/documents\/$/) && method === "post",
    handler: async (_, data) => {
      await mockDelay(800);
      const newDoc = {
        id: `doc-${Date.now()}`,
        title: data?.get?.("title") || "New Document",
        reference_number: `DOC-${Date.now()}`,
        description: "",
        document_type: MOCK_DOCUMENT_TYPES[0],
        owner: MOCK_USER,
        department: MOCK_USER.department,
        status: "draft",
        current_version: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_self_upload: true,
      };
      return { data: newDoc };
    },
  },
  {
    match: (url, method) => url.includes("/documents/types/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_DOCUMENT_TYPES };
    },
  },

  // ── Workflows ───────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/workflows/tasks/my_tasks/") && method === "get",
    handler: async () => {
      await mockDelay(300);
      return { data: MOCK_WORKFLOW_TASKS };
    },
  },
  {
    match: (url, method) => url.includes("/workflows/tasks/") && method === "get",
    handler: async () => {
      await mockDelay(300);
      return { data: mockPaginatedResponse(MOCK_WORKFLOW_TASKS) };
    },
  },
  {
    match: (url, method) => url.includes("/workflows/templates/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_WORKFLOW_TEMPLATES };
    },
  },
  {
    match: (url, method) => url.includes("/workflows/instances/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: [] };
    },
  },

  // ── Notifications ───────────────────────────────────────────────────────────
  {
    match: (url, method) => url.match(/\/notifications\/$/) && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_NOTIFICATIONS };
    },
  },
  {
    match: (url, method) => url.includes("/notifications/") && method === "patch",
    handler: async (url) => {
      await mockDelay(200);
      const id = url.match(/\/notifications\/([^/]+)\//)?.[1];
      const notif = MOCK_NOTIFICATIONS.find(n => n.id === id);
      if (notif) {
        return { data: { ...notif, is_read: true } };
      }
      return { data: { is_read: true } };
    },
  },

  // ── Users ───────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.match(/\/users\/$/) && method === "get",
    handler: async () => {
      await mockDelay(300);
      return { data: mockPaginatedResponse(MOCK_USERS) };
    },
  },
  {
    match: (url, method) => url.match(/\/users\/[^/]+\/$/) && method === "get",
    handler: async (url) => {
      await mockDelay(200);
      const id = url.match(/\/users\/([^/]+)\//)?.[1];
      const user = MOCK_USERS.find(u => u.id === id);
      if (user) return { data: user };
      throw { response: { status: 404, data: { detail: "User not found" } } };
    },
  },

  // ── Departments ─────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/departments/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_DEPARTMENTS };
    },
  },

  // ── Groups ──────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.match(/\/groups\/$/) && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: MOCK_GROUPS };
    },
  },
  {
    match: (url, method) => url.match(/\/groups\/[^/]+\/$/) && method === "get",
    handler: async (url) => {
      await mockDelay(200);
      const id = url.match(/\/groups\/([^/]+)\//)?.[1];
      const group = MOCK_GROUPS.find(g => g.id === id);
      if (group) return { data: group };
      throw { response: { status: 404, data: { detail: "Group not found" } } };
    },
  },

  // ── Audit ───────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/audit/") && method === "get",
    handler: async () => {
      await mockDelay(300);
      return { data: mockPaginatedResponse(MOCK_AUDIT_LOGS) };
    },
  },

  // ── Search ──────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/search/") && method === "post",
    handler: async (_, data) => {
      await mockDelay(400);
      const query = data?.query?.toLowerCase() || "";
      const results = MOCK_DOCUMENTS.filter(
        d => d.title.toLowerCase().includes(query) || 
             d.description.toLowerCase().includes(query)
      );
      return { data: { results, count: results.length } };
    },
  },

  // ── Dashboard Stats (custom endpoint) ───────────────────────────────────────
  {
    match: (url, method) => url.includes("/dashboard/stats/") && method === "get",
    handler: async () => {
      await mockDelay(300);
      return { data: MOCK_DASHBOARD_STATS };
    },
  },

  // ── Delegations ─────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/delegations/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: [] };
    },
  },

  // ── Chat ────────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/chat/rooms/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: [] };
    },
  },
  {
    match: (url, method) => url.includes("/chat/unread/") && method === "get",
    handler: async () => {
      await mockDelay(100);
      return { data: { count: 0 } };
    },
  },

  // ── Folders ─────────────────────────────────────────────────────────────────
  {
    match: (url, method) => url.includes("/folders/") && method === "get",
    handler: async () => {
      await mockDelay(200);
      return { data: [] };
    },
  },
];

// ── Install Mock Adapter ──────────────────────────────────────────────────────

export function installMockAdapter(axiosInstance: AxiosInstance) {
  const originalRequest = axiosInstance.request.bind(axiosInstance);

  axiosInstance.request = async function (config: any) {
    const url = config.url || "";
    const method = (config.method || "get").toLowerCase();

    console.log(`[Mock API] ${method.toUpperCase()} ${url}`);

    for (const handler of mockHandlers) {
      if (handler.match(url, method)) {
        try {
          const result = await handler.handler(url, config.data, config.params);
          console.log(`[Mock API] Response:`, result.data);
          return result;
        } catch (error: any) {
          console.log(`[Mock API] Error:`, error);
          throw error;
        }
      }
    }

    // Fallback: return empty success for unhandled routes
    console.log(`[Mock API] No handler for ${method.toUpperCase()} ${url}, returning empty response`);
    return { data: [] };
  };

  // Also mock the convenience methods
  axiosInstance.get = (url, config) => axiosInstance.request({ ...config, url, method: "get" });
  axiosInstance.post = (url, data, config) => axiosInstance.request({ ...config, url, data, method: "post" });
  axiosInstance.put = (url, data, config) => axiosInstance.request({ ...config, url, data, method: "put" });
  axiosInstance.patch = (url, data, config) => axiosInstance.request({ ...config, url, data, method: "patch" });
  axiosInstance.delete = (url, config) => axiosInstance.request({ ...config, url, method: "delete" });

  console.log("[Mock API] Mock adapter installed - all API calls will return mock data");
}
