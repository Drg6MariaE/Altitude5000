import { useContext } from "react";
import { AccountAuthContext } from "./AccountAuthContext";

export const useAccountAuth = () => {
  const ctx = useContext(AccountAuthContext);
  if (!ctx) {
    throw new Error("useAccountAuth must be used within AccountAuthProvider");
  }
  return ctx;
};
