import { Injectable } from '@nitrostack/core';
import { productionState } from './production.data.js';

@Injectable()
export class ProductionService {
    getCurrentCapacity() {
        return productionState;
    }
}
