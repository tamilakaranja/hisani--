import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";

function useAuthUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let stopProfile = () => {};

    const stopAuth = onAuthStateChanged(auth, (currentUser) => {
      stopProfile(); // stop watching the previous user

      if (!currentUser) {
        setUser(null);
        return;
      }

      // watch the same record your profile page uses
      stopProfile = onSnapshot(doc(db, "users", currentUser.uid), (snap) => {
        const data = snap.data() || {};
        setUser({
          name: data.name || currentUser.displayName,
          photo: data.photoURL || currentUser.photoURL,
        });
      });
    });

    return () => {
      stopProfile();
      stopAuth();
    };
  }, []);

  return user;
}

export default useAuthUser;