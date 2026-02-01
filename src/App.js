// src/App.js

const App = () => {
    const [file, setFile] = React.useState(null);
    const [exifData, setExifData] = React.useState(null);

    // Default Settings
    const [settings, setSettings] = React.useState({
        borderPercent: 5,
        borderColor: '#ffffff',
    });

    // Default Metadata Toggles
    const [metadata, setMetadata] = React.useState({
        model: true,
        lens: true,
        focalLength: true,
        fNumber: true,
        shutterSpeed: true,
        iso: true,
        location: false,
        time: false,
    });

    const handleUpload = async (uploadedFile) => {
        setFile(uploadedFile);
        const data = await window.ExifUtils.extractExifData(uploadedFile);
        setExifData(data || {});
    };

    const toggleMetadata = (key) => {
        setMetadata(prev => ({ ...prev, [key]: !prev[key] }));
    };

    // Use safe lucide getter, though App.js doesn't seem to use icons directly currently (except in the return JSX if I added them)
    // Wait, I did reuse icons in the empty state in the first version. Let's check. 
    // Ah, the first version had icons in the empty state: <i data-lucide="camera"...
    // But then I used ImageUploader.
    // The previous failed replacement tried to find `const { Camera... } = lucide`.
    // Let's see if I even use them in this file. 
    // Line 80 uses <i data-lucide="arrow-left"> which is vanilla.
    // I should probably switch that to a React component for consistency, but vanilla is fine if I used createIcons.
    // But I removed createIcons. So I should use the React component.

    const { ArrowLeft } = window.Icons;

    return (
        <div className="flex h-screen w-screen bg-slate-900 text-slate-100 overflow-hidden font-sans">
            {/* Sidebar Controls */}
            <aside className="shrink-0 z-20">
                <window.Controls
                    settings={settings}
                    updateSettings={setSettings}
                    metadata={metadata}
                    toggleMetadata={toggleMetadata}
                />
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 relative flex flex-col min-w-0 bg-stone-950/50">
                {/* Header / Brand */}
                {!file && (
                    <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 pointer-events-none">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            PhotoFrame
                        </h1>
                    </div>
                )}

                <div className="flex-1 relative overflow-hidden">
                    {file ? (
                        <window.PreviewCanvas
                            file={file}
                            settings={settings}
                            metadata={metadata}
                            exifData={exifData}
                        />
                    ) : (
                        <div className="h-full w-full p-12">
                            <window.ImageUploader onUpload={handleUpload} />
                        </div>
                    )}
                </div>

                {/* Reset Action (only if file exists) */}
                {file && (
                    <button
                        onClick={() => { setFile(null); setExifData(null); }}
                        className="absolute top-6 left-6 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition backdrop-blur-sm z-30"
                        title="New Image"
                    >
                        <ArrowLeft size={20} />
                    </button>
                )}
            </main>
        </div>
    );
};

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// No longer need createIcons calls
