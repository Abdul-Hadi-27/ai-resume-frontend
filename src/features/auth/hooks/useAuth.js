import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";
export const useAuth = () => {
  const context = useContext(AuthContext);

  const { user, setUser, loading, setLoading } = context;

  const handleLogin=async({email,password})=>{
 try{
       setLoading(true)

    const data=await login({email,password})
    // console.log(data)

    setUser(data.user)
    setLoading(false)
 }
 catch(err){
    console.log(err)
 }
 finally{
    setLoading(false)
 }


  }

  const handleRegister=async({username,email,password})=>{
    try {
      setLoading(true)
      const data=await register({username,email,password})
      // console.log(data)
      setUser(data.user)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }
  const handleLogout=async()=>{
    try {
      await logout()
      setUser(null)
    } catch (err) {
      console.error("Error logging out:", err)
      throw err
    }
  }

return{user,loading,handleLogin,handleLogout,handleRegister}

};
