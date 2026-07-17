import { useForm } from "react-hook-form";
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import api from "@/Api/api";
import AuthContext from "@/Context/AuthContext";

const loginFunction = async (data) => {
  const res = await api.post("/api/user/login", data);
  return res.data;
};

const LoginPage = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: loginFunction,
    onSuccess: (data) => {
      reset();

      const userData = data.user || data.doctor || data.patient || data.superAdmin;

      localStorage.setItem("token", data.jwtToken);
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);

      
      if (userData.role === "PATIENT") {
        navigate("/patient/dashboard");
      } else if (userData.role === "DOCTOR") {
        navigate("/doctor/dashboard");

      }
      else if (userData.role === "SUPERADMIN") {
        navigate("/admin/dashboard");
      } 
      
      else {
        // Agar koi role match na ho toh default route
        navigate("/");
      }
    },
    onError: () => {
      alert("Invalid email or password");
    },
  });


  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && token !== "undefined" && token !== "null" && storedUser) {
      const userData = JSON.parse(storedUser);

      if (userData.role === "PATIENT") {
        navigate("/patient/dashboard", { replace: true });
      } else if (userData.role === "DOCTOR") {
        navigate("/doctor/dashboard", { replace: true });
      }
    }
  }, [navigate]);

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-xl rounded-2xl border-0">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
            🏥
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-slate-800">
              Welcome Back
            </CardTitle>
            <CardDescription className="mt-2 text-slate-500">
              Sign in to access your healthcare account.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="doctor@example.com"
                {...register("email", { required: true })}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-sm text-blue-600 hover:underline">
                  Forgot Password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register("password", { required: true })}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;




 {/*<CardFooter className="flex flex-col gap-4">
      <div className="h-px w-full bg-slate-200"></div>

      <p className="text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <a
          href="/register"
          className="font-medium text-blue-600 hover:underline"
        >
          Create Account
        </a>
      </p>
    </CardFooter>*/}