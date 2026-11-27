import api from "./api";
import { tokenStorage } from "./tokenStorage";

export async function login(username, password) {
  const { data } = await api.post("/auth/login/", { username, password });
  tokenStorage.save(data);
  return data.user;
}

export async function logout() {
  const refresh = tokenStorage.getRefresh();
  try {
    if (refresh) await api.post("/auth/logout/", { refresh });
  } catch {
    // Even if the server call fails we still clear the local session.
  } finally {
    tokenStorage.clear();
  }
}
