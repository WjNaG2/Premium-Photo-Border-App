// src/components/PreviewCanvas.js
const { Download } = window.Icons;

const PreviewCanvas = ({ file, settings, metadata, exifData }) => {
    const canvasRef = React.useRef(null);
    const containerRef = React.useRef(null);
    const [previewUrl, setPreviewUrl] = React.useState(null);

    // Effect to render canvas when inputs change
    React.useEffect(() => {
        if (!file || !exifData) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            // High DPI scaling handled by logic, but here we work with raw pixels for output
            // Calculate dimensions
            const borderSize = Math.max(img.width, img.height) * (settings.borderPercent / 100);
            const bottomPadding = borderSize * 2.5; // Extra space for text at bottom

            // Layout: Image centered in (Width + 2*Border) x (Height + Border + BottomPadding)
            const totalWidth = img.width + (borderSize * 2);
            const totalHeight = img.height + borderSize + bottomPadding;

            canvas.width = totalWidth;
            canvas.height = totalHeight;

            // Draw Background (Border)
            ctx.fillStyle = settings.borderColor;
            ctx.fillRect(0, 0, totalWidth, totalHeight);

            // Draw Image
            ctx.drawImage(img, borderSize, borderSize);

            // Draw Metadata
            // Style: Minimalist, bottom left and right alignment in the bottom padding area
            const fontSize = Math.max(24, totalWidth * 0.015); // Dynamic font size
            ctx.font = `500 ${fontSize}px Inter, sans-serif`;
            ctx.fillStyle = settings.borderColor === '#ffffff' ? '#000000' : '#ffffff';
            // Adjust text color based on background (simple invert logic or just default to gray if not white)
            if (settings.borderColor.toLowerCase() === '#ffffff') {
                ctx.fillStyle = '#333333';
            } else {
                ctx.fillStyle = 'rgba(255,255,255,0.9)';
            }

            const textMargin = borderSize;
            const textBaseline = totalHeight - (bottomPadding / 2) + (fontSize / 3);

            // Left side: Camera Model & Lens
            let leftText = [];
            if (metadata.model && exifData.model) leftText.push(exifData.model);
            if (metadata.lens && exifData.lens) leftText.push(exifData.lens); // Simple combine

            ctx.textAlign = 'left';
            ctx.fillText(leftText.join('  |  '), textMargin, textBaseline);

            // Right side: Tech Specs (ISO, F-stop, Shutter)
            let rightText = [];
            if (metadata.focalLength && exifData.focalLength) rightText.push(`${exifData.focalLength}mm`);
            if (metadata.fNumber && exifData.fNumber) rightText.push(exifData.fNumber);
            if (metadata.shutterSpeed && exifData.shutterSpeed) rightText.push(exifData.shutterSpeed);
            if (metadata.iso && exifData.iso) rightText.push(exifData.iso);

            ctx.textAlign = 'right';
            ctx.fillText(rightText.join('  '), totalWidth - textMargin, textBaseline);

            // Update preview URL for the img tag (to scale down in UI)
            setPreviewUrl(canvas.toDataURL('image/jpeg', 0.9));
        };

        img.src = URL.createObjectURL(file);

    }, [file, settings, metadata, exifData]);

    const handleDownload = () => {
        if (!canvasRef.current) return;
        const link = document.createElement('a');
        link.download = `framed-${file.name}`;
        link.href = canvasRef.current.toDataURL('image/jpeg', 0.95);
        link.click();
    };

    if (!file) return null;

    return (
        <div className="flex flex-col items-center justify-center h-full w-full p-8 bg-slate-900/50 relative">
            <div className="relative shadow-2xl shadow-black/50 max-h-full max-w-full overflow-hidden rounded-sm" ref={containerRef}>
                {/* Visual Preview (Scaled) */}
                {previewUrl && (
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-[calc(100vh-12rem)] max-w-full object-contain"
                    />
                )}

                {/* Hidden Canvas for Rendering High-Res */}
                <canvas ref={canvasRef} className="hidden" />
            </div>

            <button
                onClick={handleDownload}
                className="absolute bottom-8 right-8 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold shadow-lg shadow-cyan-900/20 flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
            >
                <Download size={20} />
                Download Image
            </button>
        </div>
    );
};

window.PreviewCanvas = PreviewCanvas;
