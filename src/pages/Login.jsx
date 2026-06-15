import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await loginUser({
                email,
                password,
            });

            console.log("LOGIN RESPONSE:", res.data);
            console.log("USER:", res.user);

            // Save user in AuthContext + localStorage
            login(res.data.user);

            alert("Login Successful");

            navigate("/");
        } catch (error) {
            console.log("FULL ERROR:", error);
            console.log("RESPONSE:", error.response);
            console.log("DATA:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl mb-5">
                Login
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 max-w-sm"
            >
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    className="border p-2"
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    className="border p-2"
                    required
                />

                <button
                    type="submit"
                    className="bg-black text-white p-2"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;