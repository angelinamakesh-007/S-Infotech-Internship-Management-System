/**
 * Token storage.
 * Tokens are kept in sessionStorage so an admin session ends when the browser
 * tab is closed. (Never put tokens in the URL or in code.)
 */
const ACCESS = "sinfotech_access";
const REFRESH = "sinfotech_refresh";
const USER = "sinfotech_user";

export const tokenStorage = {
  getAccess: () => sessionStorage.getItem(ACCESS),
  getRefresh: () => sessionStorage.getItem(REFRESH),
  getUser() {
    try {
      return JSON.parse(sessionStorage.getItem(USER));
    } catch {
      return null;
    }
  },
  save({ access, refresh, user }) {
    if (access) sessionStorage.setItem(ACCESS, access);
    if (refresh) sessionStorage.setItem(REFRESH, refresh);
    if (user) sessionStorage.setItem(USER, JSON.stringify(user));
  },
  clear() {
    [ACCESS, REFRESH, USER].forEach((key) => sessionStorage.removeItem(key));
  },
};
