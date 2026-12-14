
"use client";

import { authClient } from "@/lib/auth-client";

const JWTTestPage = () => {
    const handleGetToken = async () => {
        const { data, error } = await authClient.token();

        if (error) {
            console.log("JWT Error:", error);
            return;
        }

        console.log("JWT Token:", data.token);
    };

    return (
        <div className="p-10">
            <h1 className="mb-4 text-xl font-bold">
                JWT Token Test
            </h1>

            <button
                onClick={handleGetToken}
                className="rounded bg-green-700 px-5 py-3 text-white"
            >
                Get JWT Token
            </button>
        </div>
    );
};

export default JWTTestPage;
