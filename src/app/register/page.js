// app/register/page.js
'use client';
import { Suspense } from 'react';
import RegisterForm from './RegisterForm';

export default function Register() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen flex-col items-center justify-center py-2">
                <div className="xl:w-1/3 lg:w-1/2 md:w-1/2 w-full px-4">
                    <div className="glass-effect-light p-10 rounded-2xl shadow-sm text-white w-full">
                        <div className="animate-pulse">
                            <div className="h-8 bg-gray-300 rounded mb-6 mx-auto w-32"></div>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                    <div className="h-10 bg-gray-300 rounded"></div>
                                </div>
                                <div className="h-10 bg-gray-300 rounded"></div>
                                <div className="h-12 bg-gray-300 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        }>
            <RegisterForm />
        </Suspense>
    );
}