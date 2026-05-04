import { Injectable } from '@nitrostack/core';
import { supplierData } from './supplier.data.js';

@Injectable()
export class SupplierService {

    getSupplierReliability(supplierId: string) {
        return supplierData[supplierId] || {
            delayProbability: 0.2,
            riskLevel: 'MEDIUM'
        };
    }
}