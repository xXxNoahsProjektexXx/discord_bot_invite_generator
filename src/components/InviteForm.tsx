"use client";

import { useMemo } from "react";
import PermissionCalculator from "./PermissionCalculator";
import UrlPreview from "./UrlPreview";
import Presets from "./Presets";

export default function InviteForm({ params, setParams }: any) {
    const update = (key: string, value: any) => {
        setParams((prev: any) => ({ ...prev, [key]: value }));
    };

    const inviteUrl = useMemo(() => {
        const query = new URLSearchParams();

        Object.entries(params).forEach(([key, val]: any) => {
            if (!val || (Array.isArray(val) && val.length === 0)) return;

            if (Array.isArray(val)) query.set(key, val.join(" "));
            else query.set(key, String(val));
        });

        return `https://discord.com/oauth2/authorize?${query.toString()}`;
    }, [params]);

    const toggleScope = (scope: string) => {
        update(
            "scope",
            params.scope.includes(scope)
                ? params.scope.filter((s: string) => s !== scope)
                : [...params.scope, scope]
        );
    };

    return (
        <>
            {/* LEFT */}
            <div className="space-y-6">
                <Section title="Basic">
                    <Input
                        label="Client ID"
                        value={params.client_id}
                        onChange={(v) => update("client_id", v)}
                    />
                    <Input
                        label="Guild ID"
                        value={params.guild_id}
                        onChange={(v) => update("guild_id", v)}
                    />
                </Section>

                <Section title="Scopes">
                    <div className="flex flex-wrap gap-2">
                        {["bot", "applications.commands", "identify"].map((s) => (
                            <button
                                key={s}
                                onClick={() => toggleScope(s)}
                                className={`px-3 py-1 rounded-md text-sm border transition ${
                                    params.scope.includes(s)
                                        ? "bg-purple-600 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                                        : "bg-white/5 border-white/10 hover:bg-white/10"
                                }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </Section>

                <Section title="Permissions">
                    <PermissionCalculator
                        value={params.permissions}
                        onChange={(val) => update("permissions", val)}
                    />
                </Section>

                <Presets data={params} onLoad={setParams} />
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
                <UrlPreview url={inviteUrl} />

                <a
                    href={inviteUrl}
                    target="_blank"
                    className="block text-center font-medium bg-purple-600 hover:bg-purple-700 transition p-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                >
                    Invite Bot →
                </a>
            </div>
        </>
    );
}

/* UI Components */

function Section({ title, children }: any) {
    return (
        <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider text-gray-400">
                {title}
            </h2>
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-4">
                {children}
            </div>
        </div>
    );
}

function Input({ label, value, onChange }: any) {
    return (
        <div className="space-y-1">
            <p className="text-xs text-gray-400">{label}</p>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm focus:outline-none focus:border-purple-500"
            />
        </div>
    );
}