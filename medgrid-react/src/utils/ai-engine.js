/**
 * ai-engine.js - Simulated AI Intelligence Modules
 * MedGrid Platform
 */

export const AIEngine = {
    /**
     * Hospital Recommendation Engine
     * Logic: Scores hospitals based on wait times, availability, and proximity.
     */
    getRecommendations: (hospitals, patientCoordinates, requiredResource) => {
        return hospitals.map(hospital => {
            // Simulated scoring logic
            let score = 100;

            // 1. Proximity Penalty (Approximate distance)
            const distance = Math.random() * 10; // Mock distance in km
            score -= (distance * 5);

            // 2. Resource Weighting
            const avail = hospital[requiredResource] || 0;
            if (avail === 0) score -= 50; // Heavily penalize zero availability
            else if (avail < 5) score -= 10; // Penalize low stock

            // 3. Efficiency Bonus (Randomized "Efficiency" metric)
            const efficiency = 0.8 + (Math.random() * 0.4);
            score *= efficiency;

            return {
                ...hospital,
                matchScore: Math.max(0, Math.min(100, Math.round(score))),
                estimatedWait: Math.floor(Math.random() * 30) + 5 // Mins
            };
        }).sort((a, b) => b.matchScore - a.matchScore);
    },

    /**
     * Fraud & Anomaly Detection
     * Logic: Detects suspicious spikes in bed occupancy or long-stay outliers.
     */
    detectAnomalies: (events) => {
        // const threshold = 1.5; // Sensitivity
        return events.map(event => {
            let risk = 'low';
            let reason = '';

            // Example: Spike detection
            if (event.type === 'Bed Override' && event.severity === 'Critical') {
                risk = 'high';
                reason = 'Manual override of ICU priority queue detected.';
            }

            // Example: Throughput anomaly
            if (event.duration > 240) { // 240 hours = 10 days
                risk = 'medium';
                reason = 'Patient stay duration exceeds 95th percentile.';
            }

            return { ...event, risk, reason };
        });
    },

    /**
     * Bed Demand Prediction
     * Logic: Predicts occupancy for the next 24 hours based on trends.
     */
    predictDemand: (historicalData) => {
        // Simple linear regression simulation
        return historicalData.map(val => {
            const noise = (Math.random() - 0.5) * 10;
            return Math.round(val + (val * 0.15) + noise); // Predicted 15% increase
        });
    }
};
