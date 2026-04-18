import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export function useAuth() {
  const { identity, isAuthenticated, isLoggingIn, login, clear } =
    useInternetIdentity();

  const principalText = isAuthenticated
    ? identity?.getPrincipal().toText()
    : undefined;

  const shortPrincipal = principalText
    ? `${principalText.slice(0, 5)}...${principalText.slice(-3)}`
    : undefined;

  return {
    isLoggedIn: isAuthenticated,
    isLoggingIn,
    identity,
    shortPrincipal,
    login,
    signOut: clear,
  };
}
