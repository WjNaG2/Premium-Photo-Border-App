// src/utils/exifUtils.js

const extractExifData = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/exif', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            console.error("Backend error:", response.statusText);
            return null;
        }

        const data = await response.json();
        console.log("Backend EXIF Data:", data);

        // The backend already normalizes keys, but we double-check or format if strictly needed.
        // The backend returns: dateTime, model, lens, fNumber, iso, shutterSpeed, focalLength

        return {
            make: '', // Often redundant if Model is present, or can be added to backend
            model: data.model || 'Unknown Model',
            lens: data.lens || '',
            focalLength: data.focalLength || '',
            fNumber: data.fNumber || '',
            iso: data.iso || '',
            shutterSpeed: data.shutterSpeed || '',
            dateTime: data.dateTime || '',
            gps: '' // Backend script didn't implement GPS, can add later if requested
        };

    } catch (error) {
        console.error("Error communicating with EXIF server", error);
        return null;
    }
};

window.ExifUtils = {
    extractExifData
};
