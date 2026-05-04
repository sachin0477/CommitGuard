import { Injectable } from '@nitrostack/core';

interface SimulationInput {
    capacityUtilization: number;
    supplierDelayProbability: number;
    overtimeAvailable: boolean;
    overtimeCost: number;
    penaltyPercent: number;
    breachTolerance: number;
    revenue: number;
}

type RiskSeverity = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

@Injectable()
export class CommitGuardService {

    simulateCommitment(input: SimulationInput) {

        const {
            capacityUtilization,
            supplierDelayProbability,
            overtimeAvailable,
            overtimeCost,
            penaltyPercent,
            breachTolerance,
            revenue
        } = input;

        // --- BREACH PROBABILITY MODEL ---
        const capacityRisk =
            capacityUtilization > 95 ? 0.35 :
                capacityUtilization > 90 ? 0.25 :
                    capacityUtilization > 80 ? 0.15 :
                        0.05;

        const supplierRisk = supplierDelayProbability * 0.4;

        const baselineBreach = Math.min(
            capacityRisk + supplierRisk,
            0.95
        );

        const penaltyAmount = revenue * (penaltyPercent / 100);

        const baselineEV =
            revenue - (baselineBreach * penaltyAmount);

        // --- SCENARIO A: Overtime ---
        let overtimeScenario = null;

        if (overtimeAvailable) {
            const improvedBreach = Math.max(baselineBreach - 0.2, 0.05);

            const overtimeEV =
                revenue -
                (improvedBreach * penaltyAmount) -
                overtimeCost;

            overtimeScenario = {
                name: 'Approve Overtime',
                breachProbability: improvedBreach,
                expectedValue: overtimeEV,
                costImpact: overtimeCost
            };
        }

        // --- SCENARIO B: Split Delivery ---
        const splitBreach = Math.max(baselineBreach - 0.15, 0.05);

        const splitEV =
            revenue - (splitBreach * penaltyAmount);

        const splitScenario = {
            name: 'Split Delivery',
            breachProbability: splitBreach,
            expectedValue: splitEV,
            costImpact: 0
        };

        // --- DETERMINE BEST OPTION ---
        const scenarios = [
            {
                name: 'Baseline',
                breachProbability: baselineBreach,
                expectedValue: baselineEV,
                costImpact: 0
            },
            ...(overtimeScenario ? [overtimeScenario] : []),
            splitScenario
        ];

        const recommended = scenarios.reduce((best, current) =>
            current.expectedValue > best.expectedValue ? current : best
        );

        const guardrailStatus =
            baselineBreach > breachTolerance
                ? 'ABOVE_TOLERANCE'
                : 'WITHIN_TOLERANCE';

        // --- RISK SEVERITY CLASSIFICATION ---
        function classifyRisk(
            breachProbability: number,
            guardrailStatus: string
        ): RiskSeverity {

            if (guardrailStatus === 'ABOVE_TOLERANCE') return 'CRITICAL';
            if (breachProbability > 0.5) return 'HIGH';
            if (breachProbability > 0.2) return 'MODERATE';
            return 'LOW';
        }

        const riskSeverity = classifyRisk(
            baselineBreach,
            guardrailStatus
        );

        const evaluationId = `EV-${Date.now()}`;

        return {
            evaluationId,
            baseline: scenarios[0],
            scenarios,
            recommendedScenario: recommended.name,
            guardrailStatus,
            riskSeverity
        };
    }

    logDecision(input: {
        evaluationId: string;
        customerId: string;
        scenarioChosen: string;
        guardrailStatus: string;
        justification?: string;
    }) {

        const timestamp = new Date().toISOString();

        return {
            status: 'LOGGED',
            timestamp,
            ...input
        };
    }
}