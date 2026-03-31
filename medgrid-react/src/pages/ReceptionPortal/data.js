export const initialReceptionState = {
    hospital: {
        name: "City Central Hospital",
        id: "MG-9921",
    },
    patients: [
        { id: 'PID-1024', name: 'James Wilson', age: 45, gender: 'Male', condition: 'Critical', bedId: 'ICU-01', ward: 'icu', admittedAt: 'MAR 15, 08:30 AM', phone: '+91 98765 43210', emergency: 'Sarah Wilson (+91 98765 43211)', address: 'Sector 14, Navi Mumbai', history: [{ time: '08:30 AM', type: 'Admission', msg: 'Admitted to ICU Unit 01' }] },
        { id: 'PID-1025', name: 'Sarah Chen', age: 32, gender: 'Female', condition: 'Stable', bedId: 'GEN-14', ward: 'general', admittedAt: 'MAR 15, 09:15 AM', phone: '+91 98765 43220', emergency: 'Li Chen (+91 98765 43221)', address: 'Goregaon East, Mumbai', history: [{ time: '09:15 AM', type: 'Admission', msg: 'Admitted to General Ward' }] },
        { id: 'PID-1026', name: 'Robert Fox', age: 58, gender: 'Male', condition: 'Serious', bedId: 'EMR-04', ward: 'emergency', admittedAt: 'MAR 15, 10:45 AM', phone: '+91 98765 43230', emergency: 'Jane Fox (+91 98765 43231)', address: 'Powai, Mumbai', history: [{ time: '10:45 AM', type: 'Admission', msg: 'Emergency Admission' }] }
    ],
    beds: {
        general: Array.from({ length: 30 }, (_, i) => ({ id: `GEN-${i+1}`, status: i === 13 ? 'occupied' : 'available', patientId: i === 13 ? 'PID-1025' : null })),
        icu: Array.from({ length: 12 }, (_, i) => ({ id: `ICU-${i+1}`, status: i === 0 ? 'occupied' : (i === 2 ? 'maintenance' : 'available'), patientId: i === 0 ? 'PID-1024' : null })),
        emergency: Array.from({ length: 8 }, (_, i) => ({ id: `EMR-${i+1}`, status: i === 3 ? 'occupied' : 'available', patientId: i === 3 ? 'PID-1026' : null }))
    },
    activeWard: 'general',
    activity: [
        { id: 1, time: '2 mins ago', msg: 'Robert Fox arrived via Ambulance #GJ-12', type: 'emergency' },
        { id: 2, time: '15 mins ago', msg: 'Sarah Chen assigned to General Ward GEN-14', type: 'admission' },
        { id: 3, time: '45 mins ago', msg: 'James Wilson stabilized in ICU Node 01', type: 'condition' }
    ],
    nearbyHospitals: [
        { id: 'H-101', name: "Apex Trauma Center", distance: "2.4 km", icu: 4, general: 12, category: 'Trauma', rating: 4.8 },
        { id: 'H-102', name: "Metro Multispecialty", distance: "5.1 km", icu: 2, general: 30, category: 'Private', rating: 4.5 },
        { id: 'H-103', name: "Govt. Civil Hospital", distance: "3.8 km", icu: 0, general: 8, category: 'Government', rating: 4.2 }
    ]
};
