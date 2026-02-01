// src/components/ImageUploader.js
const { UploadCloud, Image: ImageIcon } = window.Icons;

const ImageUploader = ({ onUpload }) => {
    const [isDragging, setIsDragging] = React.useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            onUpload(file);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div
            className={`flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-2xl transition-all duration-300 ${isDragging
                ? 'border-cyan-500 bg-cyan-500/10'
                : 'border-slate-600 hover:border-slate-500 hover:bg-slate-800/50'
                }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className="flex flex-col items-center gap-4 text-slate-400">
                <div className={`p-4 rounded-full bg-slate-800 transition-transform duration-300 ${isDragging ? 'scale-110 text-cyan-400' : ''}`}>
                    <UploadCloud size={48} />
                </div>
                <div className="text-center">
                    <p className="text-lg font-medium text-slate-200">Drag & drop your photo here</p>
                    <p className="text-sm mt-1">or</p>
                </div>
                <label className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium cursor-pointer transition shadow-lg shadow-cyan-900/20">
                    Browse Files
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileSelect} />
                </label>
                <p className="text-xs text-slate-500 mt-2">Supports JPG, PNG, WEBP</p>
            </div>
        </div>
    );
};

window.ImageUploader = ImageUploader;
