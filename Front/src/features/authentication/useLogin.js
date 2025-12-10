import { useMutation } from "@tanstack/react-query";
import { Login as LoginApi } from "../../services/apiAuth";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


export function useLogin() {
    const navigate = useNavigate();
    const { mutate: Login, isLoading } = useMutation({
      mutationFn: async ({ email, password }) => await LoginApi({ email, password }),
      onSuccess: (user) => {
        console.log(user);
        navigate('/dashboard', { replace: true });
      },
      onError: (err) => {
        console.error('Login error:', err);
        toast.error(err.message);
      },
    });
  
    return { Login, isLoading };
  }
