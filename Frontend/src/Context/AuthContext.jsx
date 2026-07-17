
import { useState,createContext } from "react";


const AuthContext = createContext()


 export const AuthProvider = ({children}) => {
    
const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      return null;
    }
  });
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  
   
  };
    return (
       <>
      <AuthContext.Provider value={{user,setUser,handleLogout}}>
        {children}
      </AuthContext.Provider>
       </>
    );
}

export default AuthContext;