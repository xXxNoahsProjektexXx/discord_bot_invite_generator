"use client";

import { useState, useMemo } from "react";

type Params = {
    client_id: string;
    scope: string[];
    permissions: string;
    guild_id: string;
    disable_guild_select: boolean;
    response_type: string;
    redirect_uri: string;
    prompt: string;
    integration_type: string;
};

export default function InviteGenerator() {
    const [params, setParams] = useState<Params>({
        client_id: "",
        scope: ["bot", "applications.commands"],
        permissions: "0",
        guild_id: "",
        disable_guild_select: false,
        response_type: "code",
        redirect_uri: "",
        prompt: "consent",
        integration_type: "0",
    });

    const update = (key: keyof Params, value: any) => {
        setParams((prev) => ({ ...prev, [key]: value }));
    };

    const inviteUrl = useMemo(() => {
        const base = "https://discord.com/oauth2/authorize";

        const query = new URLSearchParams();

        if (params.client_id) query.set("client_id", params.client_id);
        if (params.scope.length)
            query.set("scope", params.scope.join(" "));
        if (params.permissions)
            query.set("permissions", params.permissions);
        if (params.guild_id) query.set("guild_id", params.guild_id);
        if (params.disable_guild_select)
            query.set("disable_guild_select", "true");
        if (params.response_type)
            query.set("response_type", params.response_type);
        if (params.redirect_uri)
            query.set("redirect_uri", params.redirect_uri);
        if (params.prompt) query.set("prompt", params.prompt);
        if (params.integration_type)
            query.set("integration_type", params.integration_type);

        return `${base}?${query.toString()}`;
    }, [params]);

    const toggleScope = (scope: string) => {
        setParams((prev) => ({
            ...prev,
            scope: prev.scope.includes(scope)
                ? prev.scope.filter((s) => s !== scope)
                : [...prev.scope, scope],
        }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-purple-950 text-white p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                <h1 className="text-3xl font-bold text-purple-400">
                    Discord Invite Generator
                </h1>

                {/* Client ID */}
                <input
                    placeholder="Client ID"
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.client_id}
                    onChange={(e) => update("client_id", e.target.value)}
                />

                {/* Guild ID */}
                <input
                    placeholder="Guild ID (optional)"
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.guild_id}
                    onChange={(e) => update("guild_id", e.target.value)}
                />

                {/* Permissions */}
                <input
                    placeholder="Permissions (number)"
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.permissions}
                    onChange={(e) => update("permissions", e.target.value)}
                />

                {/* Scopes */}
                <div className="space-y-2">
                    <p className="text-purple-300">Scopes</p>
                    <div className="flex flex-wrap gap-2">
                        {[
                            "bot",
                            "applications.commands",
                            "identify",
                            "guilds",
                            "guilds.join",
                            "email",
                            "connections",
                            "rpc",
                            "webhook.incoming",
                        ].map((scope) => (
                            <button
                                key={scope}
                                onClick={() => toggleScope(scope)}
                                className={`px-3 py-1 rounded-lg ${
                                    params.scope.includes(scope)
                                        ? "bg-purple-600"
                                        : "bg-zinc-700"
                                }`}
                            >
                                {scope}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Disable Guild Select */}
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={params.disable_guild_select}
                        onChange={(e) =>
                            update("disable_guild_select", e.target.checked)
                        }
                    />
                    Disable Guild Select
                </label>

                {/* Redirect URI */}
                <input
                    placeholder="Redirect URI"
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.redirect_uri}
                    onChange={(e) => update("redirect_uri", e.target.value)}
                />

                {/* Prompt */}
                <select
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.prompt}
                    onChange={(e) => update("prompt", e.target.value)}
                >
                    <option value="consent">consent</option>
                    <option value="none">none</option>
                </select>

                {/* Integration Type */}
                <select
                    className="w-full p-3 rounded-xl bg-zinc-800"
                    value={params.integration_type}
                    onChange={(e) => update("integration_type", e.target.value)}
                >
                    <option value="0">Guild Install</option>
                    <option value="1">User Install</option>
                </select>

                {/* Output */}
                <div className="bg-black/40 p-4 rounded-xl border border-purple-700">
                    <p className="text-sm text-gray-400 mb-2">Generated URL</p>
                    <code className="break-all text-purple-300">
                        {inviteUrl}
                    </code>
                </div>

                <a
                    href={inviteUrl}
                    target="_blank"
                    className="block text-center bg-purple-600 hover:bg-purple-700 p-3 rounded-xl"
                >
                    Invite Bot
                </a>
            </div>
        </div>
    );
}