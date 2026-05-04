import { Injectable } from '@nitrostack/core';
import { contractData } from './finance.data.js';

@Injectable()
export class FinanceService {

    getContractTerms(customerId: string) {
        return contractData[customerId] || {
            customerTier: 'STANDARD',
            penaltyPercent: 12,
            breachTolerance: 0.3
        };
    }
}