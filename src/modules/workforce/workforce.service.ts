import { Injectable } from '@nitrostack/core';
import { workforceState } from './workforce.data.js';

@Injectable()
export class WorkforceService {

    getWorkforceConstraints() {
        return workforceState;
    }
}