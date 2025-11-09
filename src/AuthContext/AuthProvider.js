import { getAuth, onAuthStateChanged } from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";



const AuthContext = createContext()

const AuthProvider = (props) => {
  const [user, setUser] = useState(null)
  const auth = getAuth()
  useEffect(() => {
    checkLogin()
  },[])
  function checkLogin() {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(true)
      } else {
        setUser(false)
      }
    })
  }
  return (
    <AuthContext.Provider value={{user}}>
      {props.children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider };

