
"use client";
import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase";

import { setUser, setInitialized } from "./authSlice";

export default function ReduxProvider({ children }) {

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {

      if (firebaseUser) {
        store.dispatch(
          setUser({
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || "",
            email: firebaseUser.email,
          })
        );
      } else {
        store.dispatch(setUser(null));
      }

      store.dispatch(setInitialized(true));
    });

    return () => unsubscribe();
  }, []);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}
