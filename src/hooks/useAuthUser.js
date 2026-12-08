import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function useAuthUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(
        currentUser
          ? { name: currentUser.displayName, photo: currentUser.photoURL }
          : null
      );
    });
  }, []);

  return user;
}

export default useAuthUser;