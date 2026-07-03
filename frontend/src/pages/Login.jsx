import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import API from "../api/API";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data) => API.post("/auth/login", data),
    onSuccess: (res) => {
      const role = res.data.role;

      // ✅ Role-based redirect
      if (role === "doctor") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/patient-dashboard");
      }
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} placeholder="Email" />
      <input {...register("password")} type="password" placeholder="Password" />

      <button type="submit">Login</button>
    </form>
  );
}