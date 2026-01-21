import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  username: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  signup: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("myntra_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signup = (username: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem("myntra_users") || "{}");
    
    if (users[username]) {
      return false; // User already exists
    }

    users[username] = { password };
    localStorage.setItem("myntra_users", JSON.stringify(users));
    
    const newUser = { username };
    setUser(newUser);
    localStorage.setItem("myntra_user", JSON.stringify(newUser));
    return true;
  };

  const login = (username: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem("myntra_users") || "{}");
    
    if (users[username] && users[username].password === password) {
      const loggedInUser = { username };
      setUser(loggedInUser);
      localStorage.setItem("myntra_user", JSON.stringify(loggedInUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("myntra_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
