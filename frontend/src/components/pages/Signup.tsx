// url : http://localhost:3000/signup
import React from 'react'

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";

interface SignupResponse {
    // token: string;
    message: string;
    user: {
        id: number;
        email: string;
        name: string;
        createdat: Date;
    };
}

export function Signup() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleClick() {
        setIsLoading(true);
        setErrorMessage("");

        try {
            const response = await apiClient.post<SignupResponse>("/auth/signup", {
                username,
                email,
                password
            });

            // localStorage.setItem("token", response.data.token);
            navigate("/signin");
        } catch {
            setErrorMessage("Login failed. Please check your credentials.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className='mt-50 border mx-120 p-20'>
            <section className="mx-auto max-w-md space-y-4">
                <h1 className="text-2xl font-semibold">Signup</h1>
                <input
                    type="Username"
                    value={username}
                    onChange={event => setUsername(event.target.value)}
                    placeholder="Username"
                    className="w-full rounded border p-2"
                />
                <input
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="Email"
                    className="w-full rounded border p-2"
                />

                <input
                    type="password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    placeholder="Password"
                    className="w-full rounded border p-2"
                />

                <button
                    type="button"
                    onClick={handleClick}
                    disabled={isLoading}
                    className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 cursor-pointer"
                >
                    {isLoading ? "Logging in..." : "Login"}
                </button>

                {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}
            </section>
        </div>

    );
}