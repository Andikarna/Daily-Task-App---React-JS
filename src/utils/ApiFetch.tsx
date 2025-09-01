
export async function apiFetch(url: string, options: RequestInit = {}) {
  let token = localStorage.getItem("token");

  // Tambah Authorization header
  options.headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  let res = await fetch(url, options);

  // Kalau access token expired (401)
  if (res.status === 401) {
    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) throw new Error("No refresh token found");

    // Panggil API refresh
    const refreshRes = await fetch("http://localhost:8081/api/refreshToken", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: refreshToken }),
    });

    if (!refreshRes.ok) {

      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");

      window.location.href = "/login";
      throw new Error("Refresh token invalid/expired, please login again");
    } else {
      const refreshData = await refreshRes.json();

      // Simpan token baru
      localStorage.setItem("token", refreshData.newToken);
      localStorage.setItem("refresh_token", refreshData.newRefreshToken);

      token = refreshData.token;
      options.headers = {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      res = await fetch(url, options);
    }
  }

  if (!res.ok) {
    const errorData = await res.text();
    throw new Error(errorData || `Error ${res.status}`);
  }

  return res.json();
}
