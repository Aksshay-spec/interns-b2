import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import API from "../api/API";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data) => API.post("/auth/register", data),
    onSuccess: () => {
      navigate("/login"); // ✅ redirect after register
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("drname")} placeholder="Name" />
      <input {...register("specialization")} placeholder="Specialization" />
      <input {...register("email")} placeholder="Email" />
      <input {...register("password")} type="password" placeholder="Password" />

      <select {...register("role")}>
        <option value="doctor">Doctor</option>
        <option value="patient">Patient</option>
      </select>

      <button type="submit">Register</button>
    </form>
  );
}