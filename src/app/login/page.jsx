"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

const LoginPage = () => {
    useEffect(() => {
        document.title = "BookNook | Login";
    }, []);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const router = useRouter();

    async function handleLogin(e) {
        e.preventDefault();

        console.log("LOGIN BUTTON CLICKED");

        const { data, error } = await authClient.signIn.email({
            email,
            password,
        });

        console.log("LOGIN DATA:", data);
        console.log("LOGIN ERROR:", error);

        if (error) {
            toast.error(error.message);
            return;
        }
        const { data: tokenData, error: tokenError } =
            await authClient.token();

        if (tokenError) {
            toast.error("Token Error: " + tokenError.message);
            return;
        }



        toast.success("Login successful!");
        router.push("/");
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-green-50 px-4">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

                <h1 className="mb-6 text-center text-3xl font-bold text-green-800">
                    Welcome Back
                </h1>

                <form onSubmit={handleLogin} className="space-y-4">

                    <div>
                        <label className="mb-1 block font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full rounded-lg border p-3"
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-1 block font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full rounded-lg border p-3"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800"
                    >
                        Login
                    </button>

                </form>

                <p className="mt-5 text-center text-sm text-gray-600">
                    Do not have an account?{" "}
                    <Link
                        href="/register"
                        className="font-semibold text-green-700 hover:underline"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}
export default LoginPage;
