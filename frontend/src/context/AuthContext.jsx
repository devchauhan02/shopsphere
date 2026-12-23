import {createContext,useContext,useState} from 'react';
import {api} from '../lib/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('ss_user'));}catch{return null;}});const [token,setToken]=useState(()=>localStorage.getItem('ss_token'));
const save=(data)=>{setUser(data.user);setToken(data.token);localStorage.setItem('ss_user',JSON.stringify(data.user));localStorage.setItem('ss_token',data.token);};
const login=(email,password)=>api('/auth/login',{method:'POST',body:{email,password}}).then(save);
const register=(name,email,password)=>api('/auth/register',{method:'POST',body:{name,email,password}}).then(save);
const logout=()=>{setUser(null);setToken(null);localStorage.removeItem('ss_user');localStorage.removeItem('ss_token');};
return <AuthContext.Provider value={{user,token,login,register,logout}}>{children}</AuthContext.Provider>;}
export const useAuth=()=>useContext(AuthContext);
