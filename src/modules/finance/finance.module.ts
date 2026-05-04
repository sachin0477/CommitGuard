import { Module } from '@nitrostack/core';
import { FinanceService } from './finance.service.js';
import { FinanceTools } from './finance.tools.js';

@Module({
    name: 'finance',
    description: 'Finance and contract terms MCP module',
    controllers: [FinanceTools],
    providers: [FinanceService],
})
export class FinanceModule { }