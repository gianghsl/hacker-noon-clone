import { forwardRef } from "react";
import { Copy, Flag, Pencil, Quote, Share2 } from "lucide-react";

const TextSelectionPopup = forwardRef<HTMLDivElement>((_props, ref) => {
    const getSelection = () => window.getSelection()?.toString().trim();

    const handleCopy = () => {
        const selectedText = getSelection();
        if (selectedText) {
            navigator.clipboard
                .writeText(selectedText)
                .then(() => console.log("Text copied to clipboard"))
                .catch((err) => console.error("Failed to copy text: ", err));
        }
    };

    const handleShare = () => {
        const selectedText = getSelection();
        if (!selectedText) return;

        if (navigator.share) {
            navigator
                .share({
                    title: document.title,
                    text: `"${selectedText}"`,
                    url: window.location.href,
                })
                .catch((error) => console.log("Error sharing", error));
        } else {
            const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                `"${selectedText}"`
            )}&url=${encodeURIComponent(window.location.href)}`;
            window.open(url, "_blank");
        }
    };

    const handleAction = (action: string) => {
        const selectedText = getSelection();
        if (selectedText) {
            console.log(`${action} text:`, selectedText);
            alert(`${action} feature not implemented yet.`);
        }
    };

    return (
        <div
            ref={ref}
            style={{
                position: "absolute",
                display: "none",
                transform: "translate(-50%, -125%)",
            }}
            className="selection-popup z-10 flex items-center gap-1 rounded-md bg-gray-900 p-1 shadow-lg"
            onMouseUp={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
        >
            <button
                onClick={() => handleAction("Highlight")}
                className="rounded p-2 text-white hover:bg-gray-700"
                title="Highlight"
            >
                <Pencil className="h-5 w-5" />
            </button>
            <button
                onClick={handleShare}
                className="rounded p-2 text-white hover:bg-gray-700"
                title="Share"
            >
                <Share2 className="h-5 w-5" />
            </button>
            <button
                onClick={handleCopy}
                className="rounded p-2 text-white hover:bg-gray-700"
                title="Copy"
            >
                <Copy className="h-5 w-5" />
            </button>
            <button
                onClick={() => handleAction("Quote")}
                className="rounded p-2 text-white hover:bg-gray-700"
                title="Quote"
            >
                <Quote className="h-5 w-5" />
            </button>
            <button
                onClick={() => handleAction("Report")}
                className="rounded p-2 text-white hover:bg-gray-700"
                title="Report"
            >
                <Flag className="h-5 w-5" />
            </button>
        </div>
    );
});

TextSelectionPopup.displayName = "TextSelectionPopup";

export default TextSelectionPopup; 