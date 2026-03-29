"use client";

import { useState } from "react";
import InviteForm from "@/components/InviteForm";

export default function Page() {
    const [params, setParams] = useState({
        client_id: "",
        scope: ["bot", "applications.commands"],
        permissions: "0",
        guild_id: "",
    });

    return (
        <div className="min-h-screen relative text-white overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#07070c] via-[#0d0d1f] to-[#160a2e]" />

            {/* Soft Glow */}
            <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/20 blur-[180px] rounded-full" />

            <div className="relative z-10 max-w-6xl mx-auto p-8 space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-semibold">
                        Discord Invite Generator
                    </h1>
                    <p className="text-gray-400 text-sm">
                        Generate OAuth2 invite links with full control
                    </p>
                </div>

                {/* Main Card */}
                <div className="grid md:grid-cols-2 gap-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-[0_0_40px_rgba(168,85,247,0.15)]">
                    <InviteForm params={params} setParams={setParams} />
                </div>
            </div>
        </div>
    );
}