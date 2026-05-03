import { cookies } from "next/headers";

const getUserPreferences = async () => {
  const cookieStore = await cookies();
  const raw = cookieStore.get("user_prefs")?.value

  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export { getUserPreferences }