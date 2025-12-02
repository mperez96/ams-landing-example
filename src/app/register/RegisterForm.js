'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import FinisherAnimation from '@/app/components/animations/FinisherAnimation';

export default function RegisterForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const isLoading = false;

    const [givenName, setGivenName] = useState('');
    const [firstLastName, setFirstLastName] = useState('');
    const [secondLastName, setSecondLastName] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [email, setEmail] = useState('');
    const [site_id, setSiteId] = useState('');
    const sourceId = searchParams.get('source') || 1;

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            // register
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <FinisherAnimation className="flex min-h-screen flex-col items-center justify-center py-2">
            <div className="xl:w-1/3 lg:w-1/2 md:w-1/2 w-full px-4">
                <h1 className="text-2xl font-bold mb-6 text-center text-white">Sign Up</h1>

                {error && (
                    <div className="bg-accent-100 border border-accent-400 text-accent-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 glass-effect-light p-10 rounded-2xl shadow-sm text-white w-full">
                    <div className="space-y-4">
                        <input type="hidden" name="source_id" value={sourceId} />
                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label htmlFor="givenName" className="block text-sm font-medium">
                                    Given Name <span className="text-accent-500">*</span>
                                </label>
                                <input
                                    id="givenName"
                                    type="text"
                                    value={givenName}
                                    onChange={(e) => setGivenName(e.target.value)}
                                    required
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-obsidian-950"
                                    placeholder="..."
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstLastName" className="block text-sm font-medium">
                                    First Last Name <span className="text-accent-500">*</span>
                                </label>
                                <input
                                    id="firstLastName"
                                    type="text"
                                    value={firstLastName}
                                    onChange={(e) => setFirstLastName(e.target.value)}
                                    required
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-obsidian-950"
                                    placeholder="..."
                                />
                            </div>

                            <div>
                                <label htmlFor="secondLastName" className="block text-sm font-medium">
                                    Second Last Name
                                </label>
                                <input
                                    id="secondLastName"
                                    type="text"
                                    value={secondLastName}
                                    onChange={(e) => setSecondLastName(e.target.value)}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-obsidian-950"
                                    placeholder="..."
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="whatsapp" className="block text-sm font-medium">
                                    WhatsApp <span className="text-accent-500">*</span>
                                </label>
                                <input
                                    id="whatsapp"
                                    type="text"
                                    value={whatsapp}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                                        setWhatsapp(value);
                                    }}
                                    required
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-obsidian-950"
                                    placeholder="..."
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium">
                                    Email <span className="text-accent-500">*</span>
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
                        </div>
                    </div>

                    <div>
                        <label htmlFor="state" className="block text-sm font-medium">
                            Pick the closest site to you <span className="text-accent-500">*</span>
                        </label>
                        <select
                            id="state"
                            value={site_id}
                            onChange={(e) => setSiteId(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 appearance-none text-obsidian-950"
                        >
                            <option value="" disabled>Select a state</option>
                            <option value={1}>Monterrey</option>
                            <option value={2}>Aguascalientes</option>
                        </select>
                    </div>

                    <div className="text-sm text-cobalt-400 bg-white p-3 rounded-lg">
                        <p>A password will be generated automatically and sent to your email address.</p>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-accent-500 hover:bg-accent-600 text-white font-medium py-2 px-4 rounded-full disabled:opacity-50"
                    >
                        {isLoading ? 'Signing Up...' : 'Sign Up'}
                    </button>

                    <p className="mt-4 text-center text-white">
                        Already have an account?{' '}
                        <Link href="/login" className="text-primary-700 hover:text-700-600 font-semibold underline">
                            Log In
                        </Link>
                    </p>
                </form>

            </div>
        </FinisherAnimation>
    );
}