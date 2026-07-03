import React from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const Register = () => {
const navigate = useNavigate();

const { register, handleSubmit, reset } = useForm();

const mutation = useMutation({
mutationFn: (data) => API.post("/register", data),
onSuccess: () => {
alert("Registered Successfully ✅");
reset();
navigate("/login");
},
});

const onSubmit = (data) => {
mutation.mutate(data);
};

return ( <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-pink-200 to-pink-400"> <form
     onSubmit={handleSubmit(onSubmit)}
     className="bg-white p-8 rounded-2xl w-96 shadow-lg"
   > <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
Doctor Registration </h2>


    {/* Name */}
    <input
      {...register("name")}
      placeholder="Doctor Name"
      className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
    />

    {/* Specialization */}
    <input
      {...register("specialization")}
      placeholder="Specialization"
      className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
    />

    {/* Clinic Name */}
    <input
      {...register("clinicName")}
      placeholder="Clinic Name"
      className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
    />

    {/* Email */}
    <input
      {...register("email")}
      placeholder="Email"
      type="email"
      className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
    />

    {/* Password */}
    <input
      type="password"
      {...register("password")}
      placeholder="Password"
      className="w-full mb-6 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
    />

    {/* Button */}
    <button
      type="submit"
      className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition duration-300"
    >
      Register
    </button>
  </form>
</div>


);
};

export default Register;
