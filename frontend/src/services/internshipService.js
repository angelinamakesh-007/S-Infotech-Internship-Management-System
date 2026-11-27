import api from "./api";

/** Public: submit the application (multipart because of the PDF). */
export async function submitApplication(values, resumeFile) {
  const form = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === "" || value === null || value === undefined) return;
    form.append(key, typeof value === "boolean" ? String(value) : value);
  });
  form.append("resume", resumeFile);
  const { data } = await api.post("/internships/apply/", form);
  return data;
}

// ---- Admin ----
export const listApplications = (params) =>
  api.get("/internships/admin/applications/", { params }).then((r) => r.data);

export const getApplication = (id) =>
  api.get(`/internships/admin/applications/${id}/`).then((r) => r.data);

export const updateApplicationStatus = (id, status) =>
  api.patch(`/internships/admin/applications/${id}/status/`, { status }).then((r) => r.data);

export const addApplicationNote = (id, text) =>
  api.post(`/internships/admin/applications/${id}/notes/`, { text }).then((r) => r.data);

export const deleteApplication = (id) => api.delete(`/internships/admin/applications/${id}/`);

export const resendApplicationEmails = (id) =>
  api.post(`/internships/admin/applications/${id}/resend-emails/`).then((r) => r.data);

/** Save a Blob the browser received from the authenticated API. */
export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/** Download the resume through the authenticated API (no public URL exists). */
export async function downloadResume(id, referenceId) {
  const response = await api.get(`/internships/admin/applications/${id}/resume/`, {
    responseType: "blob",
  });
  saveBlob(response.data, `${referenceId}_resume.pdf`);
}
