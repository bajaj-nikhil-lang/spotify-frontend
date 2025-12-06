// import axios from "axios";
// import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
// import toast, {Toaster} from 'react-hot-toast';
// import { useNavigate } from "react-router-dom";

// const server = "http://localhost:5000"

// export interface User{
//     _id: string;
//     name: string;
//     email: string;
//     role: string;
//     playlist: string[];
// }

// interface UserContextType {
//     user: User | null;
//     isAuth: boolean;
//     loading: boolean;
//     btnLoading: boolean;
//     loginUser: (
//         email: string,
//         password: string,
//         navigate: (path: string) => void,
//      ) => Promise<void>;
//      registerUser: (
//         name: string,
//         email: string,
//         password: string,
//         navigate: (path: string) => void,
//      ) => Promise<void>;
//      addToPlaylist: (id: string) => void,
//      logoutUser: () => Promise<void>;
// }

// const UserContext = createContext<UserContextType | undefined>(undefined);

// interface UserProviderProps {
//     children: ReactNode
// }

// export const UserProvider: React.FC<UserProviderProps> = ({children}) => {
//     const [user, setUser] = useState<User | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [isAuth, setIsAuth] = useState(false);
//     const [btnLoading, setBtnLoading] = useState(false);

//     async function registerUser(
//         name: string,
//         email:string, 
//         password:string, 
//         navigate: (path: string) => void
//     ) {
//          setBtnLoading(true);
//          try {
//             const {data} = await axios.post(`${server}/api/v1/user/register`, {
//                 name, 
//                 email, 
//                 password,
//             })

//             toast.success(data.message);
//             localStorage.setItem("token", data.token);
//             setUser(data.user);
//             setIsAuth(true);
//             setBtnLoading(false);
//             navigate("/");
//          } catch (error: any) {
//             toast.error(error.response?.data?.message || "An error occured");
//             setBtnLoading(false);
//          }
//     }

//     async function loginUser(
//         email:string, 
//         password:string, 
//         navigate: (path: string) => void
//     ) {
//          setBtnLoading(true);
//          try {
//             const {data} = await axios.post(`${server}/api/v1/user/login`, {
//                 email, password
//             })

//             toast.success(data.message);
//             localStorage.setItem("token", data.token);
//             setUser(data.user);
//             setIsAuth(true);
//             setBtnLoading(false);
//             navigate("/");
//          } catch (error: any) {
//             toast.error(error.response?.data?.message || "An error occured");
//             setBtnLoading(false);
//          }
//     }

//     async function fetchUser() {
//         try {
//             const { data } = await axios.get(`${server}/api/v1/user/me`, {
//                 headers: {
//                     token: localStorage.getItem("token"),
//                 },
//             });

//             setUser(data);
//             setIsAuth(true);
//             setLoading(false);
//         } catch (error) {
//             console.log(error);
//             setLoading(false);
//         }
//     }

//     async function logoutUser() {
//         localStorage.clear();
//         setUser(null);
//         setIsAuth(false);

//         toast.success("User Logged Out");
//     }

//     async function addToPlaylist(id: string){
//         try {
//             const {data} = await axios.post(`${server}/api/v1/song/${id}`, {}, {
//                 headers: {
//                     token: localStorage.getItem("token"),
//                 }
//             });

//             toast.success(data.message);
//             fetchUser();
//         } catch (error: any) {
//             toast.error(error.response?.data?.message || "An Error Occured");
//         }
//     }

//     useEffect(() => {
//         fetchUser();
//     }, []);

//     const navigate = useNavigate();

// //     useEffect(() => {
// //   if (!isAuth) {
// //     navigate("/login", { replace: true });
// //   }
// // }, [isAuth]);

// const logoutUserHandler = () => {
//   logoutUser();
//   navigate("/login", { replace: true });
// };

// useEffect(() => {
//   if (!isAuth) navigate("/login", { replace: true });
// }, [isAuth]);


//     return (
//         <UserContext.Provider 
//             value={{ 
//                 user, 
//                 loading, 
//                 isAuth, 
//                 btnLoading, 
//                 loginUser, 
//                 registerUser, 
//                 logoutUser,
//                 addToPlaylist, 
//             }}
//         >
//             {children}
//             <Toaster />
//         </UserContext.Provider>
//     );
// };

// /* eslint-disable react-refresh/only-export-components */
// export const useUserData = (): UserContextType => {
//     const context = useContext(UserContext);
//     if(!context){
//         throw new Error("useUserData must be used within a UserProvider");
//     }
//     return context;
// };

// =============================================================

import axios from "axios";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import toast, { Toaster } from "react-hot-toast";

const server = "http://localhost:5000";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  playlist: string[];
}

interface UserContextType {
  user: User | null;
  isAuth: boolean;
  loading: boolean;
  btnLoading: boolean;
  loginUser: (
    email: string,
    password: string,
    navigate: (path: string) => void
  ) => Promise<void>;
  registerUser: (
    name: string,
    email: string,
    password: string,
    navigate: (path: string) => void
  ) => Promise<void>;
  addToPlaylist: (id: string) => void;
  logoutUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  async function registerUser(name: string, email: string, password: string, navigate: any) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/v1/user/register`, { name, email, password });
      toast.success(data.message);

      localStorage.setItem("token", data.token);
      setUser(data.user);
      setIsAuth(true);

      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
    setBtnLoading(false);
  }

  async function loginUser(email: string, password: string, navigate: any) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/v1/user/login`, { email, password });
      toast.success(data.message);

      localStorage.setItem("token", data.token);
      setUser(data.user);
      setIsAuth(true);

      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
    setBtnLoading(false);
  }

  async function fetchUser() {
    try {
      const { data } = await axios.get(`${server}/api/v1/user/me`, {
        headers: { token: localStorage.getItem("token") },
      });

      setUser(data);
      setIsAuth(true);
    } catch {
      setIsAuth(false);
      setUser(null);
    }
    setLoading(false);
  }

  function logoutUser() {
    localStorage.clear();
    setUser(null);
    setIsAuth(false);
    toast.success("Logged Out");
  }

  async function addToPlaylist(id: string) {
    try {
      const { data } = await axios.post(
        `${server}/api/v1/song/${id}`,
        {},
        { headers: { token: localStorage.getItem("token") } }
      );

      toast.success(data.message);
      fetchUser();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        isAuth,
        btnLoading,
        loginUser,
        registerUser,
        logoutUser,
        addToPlaylist,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const useUserData = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUserData must be used within UserProvider");
  return context;
};
