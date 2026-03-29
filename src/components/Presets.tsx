"use client";

export default function Presets({ data, onLoad }: any) {
    const save = () => {
        localStorage.setItem("invitePreset", JSON.stringify(data));
    };

    const load = () => {
        const raw = localStorage.getItem("invitePreset");
        if (!raw) return;
        onLoad(JSON.parse(raw));
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={save}
                className="flex-1 bg-white/5 hover:bg-white/10 p-2 rounded-lg text-sm border border-white/10"
            >
                Save
            </button>
            <button
                onClick={load}
                className="flex-1 bg-white/5 hover:bg-white/10 p-2 rounded-lg text-sm border border-white/10"
            >
                Load
            </button>
        </div>
    );
}