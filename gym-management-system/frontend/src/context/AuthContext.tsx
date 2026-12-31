
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import api from "../services/api";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  profilePicture?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  updateProfilePicture: (profilePicture: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("gym_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading] = useState(false);

  const login = async (email: string, password: string) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("gym_token", response.data.token);
    localStorage.setItem(
      "gym_user",
      JSON.stringify(response.data.user)
    );

    setUser(response.data.user);
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    await api.post("/auth/register", {
      name,
      email,
      password,
    });
  };

  const updateProfilePicture = (profilePicture: string) => {
    setUser((currentUser) => {
      if (!currentUser) return currentUser;

      const updatedUser = { ...currentUser, profilePicture };
      localStorage.setItem("gym_user", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  const logout = () => {
    localStorage.removeItem("gym_token");
    localStorage.removeItem("gym_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, updateProfilePicture, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
