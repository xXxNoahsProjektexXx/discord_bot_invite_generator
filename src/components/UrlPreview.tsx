"use client";

export default function UrlPreview({ url }: { url: string }) {
    const copy = () => navigator.clipboard.writeText(url);

    return (
        <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-2">Generated URL</p>

            <div className="bg-black/40 p-3 rounded-lg text-xs break-all text-purple-300 mb-3">
                {url}
            </div>

            <button
                onClick={copy}
                className="w-full bg-white/10 hover:bg-white/20 transition p-2 rounded-lg text-sm"
            >
                Copy Link
            </button>
        </div>
    );
}