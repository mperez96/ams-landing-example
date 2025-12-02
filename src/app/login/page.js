// app/login/page.js
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import img from '@/public/landing-01.png';
import logo from '@/public/logo.svg';
import FinisherAnimation from '@/app/components/animations/FinisherAnimation';
import {
    EyeIcon,
    EyeOffIcon
} from '@/app/components/icons.js'

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // login
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <FinisherAnimation className="flex min-h-screen flex-col items-center justify-center py-2 px-4">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row">
                <div className="hidden md:flex md:w-7/12 min-h-full items-center justify-center">
                    <Image src={img} alt="Centris" className="w-full h-full object-cover" width={"auto"} height={"auto"} />
                </div>

                <div className="w-full md:w-5/12 bg-white p-6 md:p-10 flex flex-col items-center justify-center gap-2">
                    <Link href="/">
                        <Image src={logo} alt="logo" className="max-w-32 mb-4" width={"auto"} height={"auto"} />
                    </Link>
                    <div className="w-full max-w-md">
                        <h1 className="text-xl font-bold mb-6 text-center">Logging In</h1>

                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value.toLowerCase())}
                                    required
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-obsidian-950"
                                    placeholder="..."
                                />
                            </div>

                            <div className="relative">
                                <label htmlFor="password" className="block text-sm font-medium">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-obsidian-950"
                                        placeholder="..."
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-obsidian-300 hover:text-gray-500"
                                    >
                                        {showPassword ? <EyeIcon /> : <EyeOffIcon />}
                                    </button>
                                </div>
                                <p className="text-right text-sm md:text-base">
                                    <Link href="/forgot-password" className="text-primary-800 hover:text-primary-900 hover:underline">
                                        {"Forgot your password? "}
                                    </Link>
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-secondary-800 hover:bg-secondary-900 text-white font-medium py-2 px-4 rounded-full"
                            >
                                {isLoading ? 'Logging In...' : 'Log In'}
                            </button>
                        </form>

                        <p className="mt-4 text-center text-sm md:text-base">
                            {"Don't have an account? "}
                            <Link href="/register" className="text-primary-800 hover:text-primary-900">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </FinisherAnimation>
    );
}