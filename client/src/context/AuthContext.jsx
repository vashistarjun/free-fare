// import { createContext, useState, useEffect } from "react";
// import api from "../api/axios";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);


//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       // Set token in axios headers
//       api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//       // Fetch current user info
//       api.get("/auth/me")
//         .then(res => setUser(res.data.user ||res.data))
//         .catch(() => setUser(null))
//         .finally(() => setLoading(false));
        
//     } 
//     else {
//       setLoading(false);
//     }
//   }, []);



// const login = async (email, password) => {
//   try {
//     const res = await api.post("/auth/login", { email, password });
//     const { token, ...userData } = res.data;

//     // Save token
//     localStorage.setItem("token", token);
//     api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

//     // Set user properly
//     setUser(userData);

//     return userData;
//   } catch (err) {
//     throw new Error("Login failed");
//   }
// };


// const signup = async (name, email, password) => {
//   const res = await api.post("/auth/register", { name, email, password });

//   const { token, ...userData } = res.data;

//   localStorage.setItem("token", token);
//   api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//   setUser(userData);  
// };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("token");
//     delete api.defaults.headers.common["Authorization"];
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };










import { createContext, useState, useEffect } from "react";
import api from "../api/axios";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      api.get("/auth/me")
        .then(res => setUser(res.data.user || res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, ...userData } = res.data;

      localStorage.setItem("token", token);
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      setUser(userData);

      return userData;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Login failed";
      throw new Error(message);
    }
  };

  const signup = async (name, email, password) => {
    try {
      const res = await api.post("/auth/register", { name, email, password });
      const { token, ...userData } = res.data;

      localStorage.setItem("token", token);
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      setUser(userData);
      return userData;
    } catch (err) {
      const errorData = err.response?.data;
      const message =
        errorData?.message ||
        (Array.isArray(errorData?.errors)
          ? errorData.errors.map((e) => e.msg).join(", ")
          : null) ||
        err.message ||
        "Signup failed";
      throw new Error(message);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  };

  // ✅ Include setUser in context so Profile.jsx can use it
  return (
    <AuthContext.Provider value={{ user, setUser, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
