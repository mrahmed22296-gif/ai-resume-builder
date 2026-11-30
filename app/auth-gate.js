"use client";

import React, { createContext, useContext } from "react";

// Sign-in and payment were removed: the site is open and free for everyone.
const openAccess = {
  user: null,
  subscribed: true,
  usesLeft: 999,
  tryConsume: () => true,
  openPaywall: () => {},
  signOutUser: () => {}
};
const AccessContext = createContext(openAccess);

export function useAccess() {
  return useContext(AccessContext);
}

export function AuthGate({ children }) {
  return <AccessContext.Provider value={openAccess}>{children}</AccessContext.Provider>;
}
