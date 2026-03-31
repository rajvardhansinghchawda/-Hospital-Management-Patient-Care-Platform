/**
 * MedGrid Icon System
 * Centralized SVG Icon Map and Utility (React-compatible ES Module)
 */

export const ICONS = {
    hospital: {
        path: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="12" y1="22" x2="12" y2="12"/><path d="M9 12h6"/><path d="M12 9v6"/>`,
        label: "Hospital"
    },
    clinic: {
        path: `<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
        label: "Clinic"
    },
    ward: {
        path: `<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4l-6 2v14h9V6z"/>`,
        label: "Ward"
    },
    bed: {
        path: `<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>`,
        label: "Hospital Bed"
    },
    stethoscope: {
        path: `<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5 a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1 a.2.2 0 1 0 .3.3"/><path d="M8 15a6 6 0 0 0 6 6h0a6 6 0 0 0 6-6v-3"/><circle cx="20" cy="10" r="2"/>`,
        label: "Stethoscope"
    },
    user: {
        path: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
        label: "User"
    },
    record: {
        path: `<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6 a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/>`,
        label: "Patient Record"
    },
    ambulance: {
        path: `<path d="M10 10H6"/><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11 a1 1 0 0 0 1 1h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684 -.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539 -3.076A1 1 0 0 0 16.382 8H14"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>`,
        label: "Ambulance"
    },
    website: {
        path: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
        label: "Website"
    },
    verified: {
        path: `<polyline points="20 6 9 17 4 12"/>`,
        label: "Verified"
    },
    eye: {
        path: `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
        label: "Eye"
    },
    alert: {
        path: `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94 a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
        label: "Alert"
    },
};

export const getIcon = (name, size = 20, variant = "neutral") => {
    const icon = ICONS[name] || ICONS.hospital;
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"
     viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
     aria-label="${icon.label}" role="img" class="icon-${variant}">
  ${icon.path}
</svg>`;
};

// Make available globally for compatibility
if (typeof window !== 'undefined') {
    window.getIcon = getIcon;
    window.ICONS = ICONS;
}
