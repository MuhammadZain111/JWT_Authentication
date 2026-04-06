import { useState } from "react";
import { useNavigate } from "react-router-dom";



function AuthForm() {
 
  const [isLogin, setIsLogin] = useState(true);
  
  const navigate = useNavigate();


  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

    
  


  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isLogin
      ? "http://localhost:5000/api/auth/login"
      : "http://localhost:5000/api/auth/register";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();


      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        alert("Login successful");
          navigate("/home");
      } else {
        alert("Signup successful");
        setIsLogin(true);
      }

    } catch (err) {
      alert(err.message);
    }
  };




  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-100 via-white to-purple-100">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl p-6 sm:p-8">

        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? "Welcome Back " : "Create Account "}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition duration-200 shadow-md"
          >
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-5">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}
        </p>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full mt-2 text-blue-600 font-medium hover:underline"
        >
          Switch to {isLogin ? "Signup" : "Login"}
        </button>

      </div>
    </div>
  );
}

export default AuthForm;