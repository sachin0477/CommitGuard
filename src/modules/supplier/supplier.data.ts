export interface SupplierInfo {
    delayProbability: number;
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

export const supplierData: Record<string, SupplierInfo> = {
    'SUP-ACME': {
        delayProbability: 0.4,
        riskLevel: 'HIGH'
    },
    'SUP-GLOBAL': {
        delayProbability: 0.1,
        riskLevel: 'LOW'
    }
};