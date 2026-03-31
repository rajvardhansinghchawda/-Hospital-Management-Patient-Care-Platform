import { AIEngine } from '../../utils/ai-engine';

export const initialMonitorData = {
    events: [
        { id: 101, hospital: 'City Central', patient: 'James Wilson', action: 'Admitted to ICU', timestamp: '2 mins ago', type: 'resource' },
        { id: 102, hospital: 'Westwood Clinical', patient: 'Sarah Chen', action: 'ICU Capacity Update', timestamp: '15 mins ago', type: 'capacity' },
        { id: 103, hospital: 'St. Jude', patient: 'Robert Fox', action: 'Internal Transfer', timestamp: '1 hour ago', type: 'resource' },
    ],
    alerts: [
        { id: 'A1', severity: 'critical', hospital: 'City Central', desc: 'Suspected bed hoarding: ICU count dropped by 10 without discharge records.', status: 'Open', timestamp: '10 mins ago' },
        { id: 'A2', severity: 'warning', hospital: 'Westwood Clinical', desc: 'Inconsistent patient record: Admitted to non-existent ward.', status: 'Investigating', timestamp: '2 hours ago' },
        { id: 'A3', severity: 'warning', hospital: 'Global Health', desc: 'Transfer delay: Critical patient waiting >2h for ambulance.', status: 'Open', timestamp: '4 hours ago' }
    ],
    verifications: [
        { id: 'V1', hospital: 'Metro Heart Institute', city: 'Mumbai', type: 'Private', status: 'Pending Audit', date: '2026-03-14' },
        { id: 'V2', hospital: 'Apex Trauma Center', city: 'Delhi', type: 'Private', status: 'Documents Missing', date: '2026-03-15' }
    ],
    corrections: [
        { id: 'C1', hospital: 'City Central', type: 'Bed Status', detail: 'Manually corrected Bed ICU-04 from Occupied to Available.', auditor: 'Supervisor', date: 'Just now' }
    ]
};

export const hospitals = ['City Central', 'Westwood Clinical', 'St. Jude', 'North General', 'Trauma Hub'];
export const actions = ['Patient Admitted', 'ICU Update', 'Bed Override', 'Resource Transfer', 'Emergency Discharge'];

export const generateFeedEvent = () => {
    const facility = hospitals[Math.floor(Math.random() * hospitals.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const type = action.toLowerCase().includes('bed') || action.toLowerCase().includes('override') ? 'override' : 'resource';
    
    // Randomly flag anomalies (15% chance)
    const analyzed = (Math.random() > 0.85) ? AIEngine.detectAnomalies([{ type: action, severity: 'Critical', duration: 300 }])[0] : { risk: 'low' };
    
    return {
        id: Date.now(),
        type,
        action,
        hospital: facility,
        analyzed,
        timestamp: 'Just Now'
    };
};
