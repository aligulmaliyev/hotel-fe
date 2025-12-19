// ==================== auth-context.tsx ====================
/* eslint-disable react-refresh/only-export-components */
import { endpoints } from "@/common/api/endpoints";
import { BASE_URL } from "@/constants/api";
import axios from "axios";
import type React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import { Statuses } from "@/common/enums/Statuses";
import { ACCESS_TOKEN_KEY, USER_KEY } from "@/constants/auth";

interface IUser {
  id: number;
  username: string;
  email: string;
  name: string;
  accountStatus: keyof typeof Statuses;
  roles: string[];
  token: string;
  hotelId: number;
}

interface AuthContextType {
  user: IUser | null;
  login: (email: string, password: string) => Promise<IUser>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(ACCESS_TOKEN_KEY);

    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Failed to parse user:", error);
        localStorage.clear();
      }
    }
    setIsLoading(false);
  }, []);


  const login = async (email: string, password: string): Promise<IUser> => {
    try {
      const response = await axios.post(`${BASE_URL}${endpoints.auth.login}`, {
        email,
        password,
      });

      const { user: userData, access_token } = response.data;

      if (!userData || !access_token) {
        throw new Error("Invalid response from server");
      }

      localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
      localStorage.setItem(USER_KEY, JSON.stringify(userData));

      setUser(userData);
      return userData;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401 || error.response?.status === 400) {
          throw new Error("Email və ya şifrə yanlışdır");
        }
        if (error.response?.status === 403) {
          throw new Error("Hesabınız deaktivdir");
        }
        throw new Error("Server xətası baş verdi");
      }
      throw new Error("Gözlənilməz xəta baş verdi");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
