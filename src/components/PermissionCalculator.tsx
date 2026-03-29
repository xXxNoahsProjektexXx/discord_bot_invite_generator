"use client";

import { PERMISSIONS } from "@/lib/permissions";

export default function PermissionCalculator({ value, onChange }: any) {
    const current = BigInt(value || "0");

    const toggle = (perm: number) => {
        let newVal = current;

        if ((current & BigInt(perm)) === BigInt(perm)) {
            newVal = current & ~BigInt(perm);
        } else {
            newVal = current | BigInt(perm);
        }

        onChange(newVal.toString());
    };

    const isActive = (perm: number) =>
        (current & BigInt(perm)) === BigInt(perm);

    return (
        <div className="space-y-4">
            {/* GROUPS */}
            <Group title="General">
                <Perm name="Administrator" value={8} />
                <Perm name="Manage Guild" value={32} />
                <Perm name="Manage Roles" value={268435456} />
            </Group>

            <Group title="Moderation">
                <Perm name="Kick Members" value={2} />
                <Perm name="Ban Members" value={4} />
            </Group>

            <Group title="Text">
                <Perm name="Send Messages" value={2048} />
                <Perm name="Manage Messages" value={8192} />
                <Perm name="Embed Links" value={16384} />
                <Perm name="Attach Files" value={32768} />
                <Perm name="Read History" value={65536} />
            </Group>

            <Group title="Advanced">
                <Perm name="Slash Commands" value={2147483648} />
            </Group>

            {/* BITFIELD */}
            <div className="text-xs text-gray-400 break-all pt-2 border-t border-white/10">
                {value}
            </div>
        </div>
    );

    function Group({ title, children }: any) {
        return (
            <div>
                <p className="text-xs text-gray-400 mb-2">{title}</p>
                <div className="flex flex-wrap gap-2">{children}</div>
            </div>
        );
    }

    function Perm({ name, value: permValue }: any) {
        const active = isActive(permValue);

        return (
            <button
                onClick={() => toggle(permValue)}
                className={`px-3 py-1.5 text-xs rounded-full border transition ${
                    active
                        ? "bg-purple-600 border-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
            >
                {name}
            </button>
        );
    }
}