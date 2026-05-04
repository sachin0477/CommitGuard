'use client';

import {
    useTheme,
    useWidgetSDK,
    useMaxHeight,
    useWidgetState
} from '@nitrostack/widgets';

export const dynamic = 'force-dynamic';

interface Scenario {
    name: string;
    breachProbability: number;
    expectedValue: number;
    costImpact: number;
}

interface WidgetData {
    customerId: string;
    baseline: Scenario;
    scenarios: Scenario[];
    recommendedScenario: string;
    guardrailStatus: 'ABOVE_TOLERANCE' | 'WITHIN_TOLERANCE';
}

interface DecisionResponse {
    status: string;
    timestamp: string;
    customerId: string;
    scenarioChosen: string;
    guardrailStatus: string;
    justification?: string;
}
export default function CommitReviewWidget() {
    const theme = useTheme();
    const maxHeight = useMaxHeight();
    const isDark = theme === 'dark';

    const { isReady, getToolOutput, callTool } = useWidgetSDK();
    const data = getToolOutput<WidgetData>();

    // Persistent widget state for confirmation message
    const [state, setState] = useWidgetState<{
        decisionStatus?: string;
    }>(() => ({
        decisionStatus: undefined
    }));

    if (!data) {
        return (
            <div style={{
                padding: '40px',
                textAlign: 'center',
                color: isDark ? '#fff' : '#000',
            }}>
                Loading commitment review... {isReady ? '(SDK ready)' : '(waiting for SDK)'}
            </div>
        );
    }

    const {
        scenarios,
        recommendedScenario,
        guardrailStatus,
        customerId
    } = data;

    const handleDecision = async (
        scenarioChosen: string,
        justification?: string
    ) => {
        const result = (await callTool('commit_decision', {
            customerId,
            scenarioChosen,
            guardrailStatus,
            justification
        })) as unknown as DecisionResponse;

        setState({
            decisionStatus: `Decision logged at ${result.timestamp}`
        });
    };

    return (
        <div style={{
            background: isDark ? '#0a0a0a' : '#f9fafb',
            minHeight: '400px',
            maxHeight: maxHeight || '600px',
            overflow: 'auto',
            padding: '20px'
        }}>
            <h1 style={{
                fontSize: '18px',
                fontWeight: 700,
                marginBottom: '12px',
                color: isDark ? '#fff' : '#111'
            }}>
                Commitment Risk Review
            </h1>

            {/* Guardrail Badge */}
            <div style={{ marginBottom: '16px' }}>
                {guardrailStatus === 'ABOVE_TOLERANCE' ? (
                    <span style={{
                        background: '#fee2e2',
                        color: '#b91c1c',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px'
                    }}>
                        Above Risk Tolerance
                    </span>
                ) : (
                    <span style={{
                        background: '#dcfce7',
                        color: '#166534',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px'
                    }}>
                        Within Risk Tolerance
                    </span>
                )}
            </div>

            {/* Scenario Table */}
            <table style={{
                width: '100%',
                borderCollapse: 'collapse'
            }}>
                <thead>
                    <tr style={{ borderBottom: `1px solid ${isDark ? '#333' : '#ddd'}` }}>
                        <th style={{ textAlign: 'left', padding: '8px' }}>Scenario</th>
                        <th style={{ textAlign: 'left', padding: '8px' }}>Breach %</th>
                        <th style={{ textAlign: 'left', padding: '8px' }}>Expected Value</th>
                        <th style={{ textAlign: 'left', padding: '8px' }}>Cost Impact</th>
                    </tr>
                </thead>
                <tbody>
                    {scenarios.map((scenario) => (
                        <tr
                            key={scenario.name}
                            style={{
                                background:
                                    scenario.name === recommendedScenario
                                        ? (isDark ? '#1a2e1a' : '#ecfdf5')
                                        : 'transparent'
                            }}
                        >
                            <td style={{ padding: '8px', fontWeight: 500 }}>
                                {scenario.name}
                                {scenario.name === recommendedScenario && (
                                    <span style={{
                                        marginLeft: '8px',
                                        fontSize: '11px',
                                        color: '#16a34a'
                                    }}>
                                        (Recommended)
                                    </span>
                                )}
                            </td>
                            <td style={{ padding: '8px' }}>
                                {(scenario.breachProbability * 100).toFixed(1)}%
                            </td>
                            <td style={{ padding: '8px' }}>
                                ${scenario.expectedValue.toLocaleString()}
                            </td>
                            <td style={{ padding: '8px' }}>
                                ${scenario.costImpact.toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Action Buttons */}
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
                <button
                    style={{
                        padding: '8px 14px',
                        background: '#16a34a',
                        color: '#fff',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                    onClick={() => handleDecision(recommendedScenario)}
                >
                    Approve Recommended
                </button>

                <button
                    style={{
                        padding: '8px 14px',
                        background: '#fbbf24',
                        color: '#000',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                    onClick={() =>
                        handleDecision(
                            'Manual Override',
                            'Business override approved'
                        )
                    }
                >
                    Override
                </button>
            </div>

            {/* Confirmation Message */}
            {state?.decisionStatus && (
                <div style={{
                    marginTop: '16px',
                    padding: '10px',
                    background: isDark ? '#1a1a1a' : '#e0f2fe',
                    borderRadius: '8px',
                    fontSize: '13px'
                }}>
                    {state.decisionStatus}
                </div>
            )}
        </div>
    );
}