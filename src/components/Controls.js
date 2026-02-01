// src/components/Controls.js
const { Sliders, Type, Palette, Layout } = window.Icons;

const Controls = ({ settings, updateSettings, metadata, toggleMetadata }) => {

    const handleChange = (key, value) => {
        updateSettings(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="w-80 bg-slate-800 border-r border-slate-700 h-full overflow-y-auto flex flex-col">
            <div className="p-6 border-b border-slate-700">
                <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex items-center gap-2">
                    <Sliders size={20} className="text-cyan-400" />
                    Editor
                </h2>
            </div>

            <div className="p-6 space-y-8 flex-1">
                {/* Border Settings */}
                <section className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Layout size={16} />
                        Border
                    </h3>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">Border Width</label>
                        <input
                            type="range"
                            min="0" max="20"
                            value={settings.borderPercent}
                            onChange={(e) => handleChange('borderPercent', parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                            <span>0%</span>
                            <span>{settings.borderPercent}%</span>
                            <span>20%</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">Color</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={settings.borderColor}
                                onChange={(e) => handleChange('borderColor', e.target.value)}
                                className="w-10 h-10 rounded cursor-pointer bg-transparent border-0 p-0"
                            />
                            <span className="text-slate-400 font-mono text-sm">{settings.borderColor}</span>
                        </div>
                    </div>
                </section>

                {/* Metadata Settings */}
                <section className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Type size={16} />
                        Metadata
                    </h3>

                    <div className="space-y-2">
                        {Object.keys(metadata).map((key) => (
                            <label key={key} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition cursor-pointer group">
                                <span className="text-sm text-slate-300 capitalize group-hover:text-white transition">
                                    {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <input
                                    type="checkbox"
                                    checked={metadata[key]}
                                    onChange={() => toggleMetadata(key)}
                                    className="w-4 h-4 rounded border-slate-500 text-cyan-500 focus:ring-cyan-500/50"
                                />
                            </label>
                        ))}
                    </div>
                </section>
            </div>

            <div className="p-4 text-xs text-center text-slate-500 border-t border-slate-700">
                Premium Photo Border • v1.0
            </div>
        </div>
    );
};

window.Controls = Controls;
