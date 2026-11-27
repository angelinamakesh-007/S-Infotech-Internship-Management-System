import api from "./api";
import { saveBlob } from "./internshipService";

export const getStats = () => api.get("/admin/dashboard/stats/").then((r) => r.data);

export async function downloadApplicationsCsv() {
  const response = await api.get("/admin/dashboard/export-applications/", { responseType: "blob" });
  saveBlob(response.data, "internship_applications.csv");
}
