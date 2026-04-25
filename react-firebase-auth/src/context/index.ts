import { createContext } from "react";

export const AuthContext = createContext(null);

export default function AuthState({ children }) {
    const [registerFormData, setRegisterFormData] = useState({
        name: "",
        email: "",
        password: "",
    }); 

    function registrationOnSubmit() { 

    }

    return <AuthContext.Provider value={{ registerFormData, setRegisterFormData, registrationOnSubmit }}>{ children } </AuthContext.Provider>

}