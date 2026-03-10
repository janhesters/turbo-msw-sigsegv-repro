import { createContext, useContext } from "react";

const NonceContext = createContext<string>("");

export function NonceProvider({
  value,
  children,
}: {
  value: string;
  children: React.ReactNode;
}) {
  return <NonceContext value={value}>{children}</NonceContext>;
}

export function useNonce() {
  return useContext(NonceContext);
}
