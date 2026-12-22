import { createContext, useContext, useState } from "react";
import { authService } from "../services/authService";
import { setStorageItem } from "../utils/storage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());

  // =========================================================================
  // [FASTAPI BACKEND API - ACTIVE]
  // =========================================================================
  const login = async (email, password) => {
    const res = await authService.login(email, password);
    if (res.ok) setUser(res.user);
    return res;
  };

  const signup = async (name, email, password) => {
    const res = await authService.signup(name, email, password);
    if (res.ok) setUser(res.user);
    return res;
  };

  const checkEmailExists = async () => true;

  const sendOtp = async (email) => authService.sendOtp(email);

  const verifyOtp = async (email, code) => authService.verifyOtp(email, code);

  const resetPassword = async (email, newPassword, otp) =>
    authService.resetPassword(email, newPassword, otp);

  const getAllUsers = async () => authService.getAllUsers();
  const addUser = async (userData) => authService.addUser(userData);

  const updateUser = async (originalEmail, userData) => {
    const res = await authService.updateUser(originalEmail, userData);
    if (
      res.ok &&
      user &&
      user.email.toLowerCase() === originalEmail.toLowerCase()
    ) {
      setStorageItem("simpleshop_current_user", res.updatedSession);
      setUser(res.updatedSession);
    }
    return res;
  };

  const deleteUser = async (email) => authService.deleteUser(email);
  const resetUsers = async () => {};

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // const login = (email, password) => {
  //   const res = authService.login(email, password);
  //   if (res.ok) setUser(res.user);
  //   return res;
  // };
  // const signup = (name, email, password) => {
  //   const res = authService.signup(name, email, password);
  //   if (res.ok) setUser(res.user);
  //   return res;
  // };
  // const checkEmailExists = (email) => authService.emailExists(email);
  // const resetPassword = (email, newPassword) => authService.resetPassword(email, newPassword);
  // const getAllUsers = () => authService.getAllUsers();
  // const addUser = (userData) => authService.addUser(userData);
  // const updateUser = (originalEmail, userData) => {
  //   const res = authService.updateUser(originalEmail, userData);
  //   if (res.ok && user && user.email.toLowerCase() === originalEmail.toLowerCase()) {
  //     setStorageItem("simpleshop_current_user", res.updatedSession);
  //     setUser(res.updatedSession);
  //   }
  //   return res;
  // };
  // const deleteUser = (email) => authService.deleteUser(email);
  // const resetUsers = () => authService.resetUsers();
  // const logout = () => {
  //   authService.logout();
  //   setUser(null);
  // };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        checkEmailExists,
        sendOtp,
        verifyOtp,
        resetPassword,
        getAllUsers,
        addUser,
        updateUser,
        deleteUser,
        resetUsers,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
