import React from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data) => API.post("/login", data),

    onSuccess: (res) => {
      const user = res.data.user;

      localStorage.setItem("user", JSON.stringify(user));

      // 🔥 ROLE BASED REDIRECT
      if (user.role === "doctor") {
        navigate("/doctor-dashboard");
      } else if (user.role === "patient") {
        navigate("/patient-dashboard");
      }
    },
  });

  const onSubmit = (data) => mutation.mutate(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} placeholder="Email" />
      <input {...register("password")} placeholder="Password" />
      {/* <input {...register("role")} placeholder="role" /> */}
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;