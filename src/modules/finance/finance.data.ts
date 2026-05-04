export interface ContractTerms {
    customerTier: 'STANDARD' | 'PREMIUM' | 'STRATEGIC';
    penaltyPercent: number;
    breachTolerance: number;
}

export const contractData: Record<string, ContractTerms> = {
    'CUST-001': {
        customerTier: 'STRATEGIC',
        penaltyPercent: 15,
        breachTolerance: 0.25
    },
    'CUST-002': {
        customerTier: 'STANDARD',
        penaltyPercent: 10,
        breachTolerance: 0.3
    },
    'CUST-003': {
        customerTier: 'PREMIUM',
        penaltyPercent: 20,
        breachTolerance: 0.15
    }
};