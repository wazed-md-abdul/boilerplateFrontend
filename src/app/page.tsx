"use client";

import { useSession, authClient } from "@/lib/auth-client";
import { Loader2, LogOut, Shield, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
    const { data: session, isPending } = useSession();
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleSignOut = async () => {
        setIsLoggingOut(true);
        try {
            await authClient.signOut();
            router.push("/");
            router.refresh();
        } catch (err) {
            console.error("Failed to sign out:", err);
        } finally {
            setIsLoggingOut(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950 transition-colors duration-300">
            <main className="w-full max-w-md space-y-8 rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-xl dark:border-zinc-800/80 dark:bg-zinc-900 transition-all duration-300">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="rounded-2xl bg-zinc-900 p-3 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 shadow-md">
                        <Shield className="h-8 w-8" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                            Better Auth Client
                        </h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Secure authentication built with Next.js & Better Auth
                        </p>
                    </div>
                </div>

                {isPending ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-3">
                        <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
                        <span className="text-sm text-zinc-400">Loading session...</span>
                    </div>
                ) : session ? (
                    <div className="space-y-6">
                        <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800/50 dark:bg-zinc-950/50">
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                                Active Session Details
                            </h2>
                            <div className="flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-350">
                                    {session.user.image ? (
                                        <img
                                            src={session.user.image}
                                            alt={session.user.name || "User profile"}
                                            className="h-10 w-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        <User className="h-5 w-5" />
                                    )}
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        {session.user.name}
                                    </p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 break-all">
                                        {session.user.email}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleSignOut}
                            disabled={isLoggingOut}
                            className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-sm transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-red-900/30 dark:bg-zinc-900 dark:text-red-400 dark:hover:bg-red-950/20 dark:hover:text-red-300 dark:focus-visible:ring-red-900 cursor-pointer"
                        >
                            {isLoggingOut ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <span className="inline-flex items-center">
                                    <LogOut className="mr-2 h-4 w-4" /> Sign Out
                                </span>
                            )}
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="rounded-xl border border-zinc-150 bg-zinc-50/50 p-4 text-center dark:border-zinc-800/50 dark:bg-zinc-950/50">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                You are not signed in. Create an account or sign in to get started.
                            </p>
                        </div>

                        <div className="grid gap-3">
                            <Link
                                href="/sign-in"
                                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 dark:focus-visible:ring-zinc-300"
                            >
                                <span className="inline-flex items-center">
                                    Sign In <ArrowRight className="ml-2 h-4 w-4" />
                                </span>
                            </Link>
                            <Link
                                href="/sign-up"
                                className="inline-flex h-10 w-full items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-300"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
