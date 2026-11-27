import api from "./api";

export const submitEnquiry = (values) => api.post("/contact/submit/", values).then((r) => r.data);

export const listEnquiries = (params) =>
  api.get("/contact/admin/enquiries/", { params }).then((r) => r.data);

export const getEnquiry = (id) => api.get(`/contact/admin/enquiries/${id}/`).then((r) => r.data);

export const updateEnquiry = (id, values) =>
  api.patch(`/contact/admin/enquiries/${id}/`, values).then((r) => r.data);
