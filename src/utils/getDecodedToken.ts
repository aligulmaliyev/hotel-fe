import { ACCESS_TOKEN_KEY } from "@/constants/auth";
import type { IJwtPayload } from "@/models/jwt-token";
import { jwtDecode } from "jwt-decode";



export function getDecodedToken(): IJwtPayload | null {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (!token) return null;

  try {
    return jwtDecode<IJwtPayload>(token);
  } catch {
    return null;
  }
}
