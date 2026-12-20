import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    baseURL: "https://booknook-server-navy-theta.vercel.app",

    fetchOptions: {
        credentials: "include",
    },

    plugins: [jwtClient()],
}); 