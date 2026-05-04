import { Module } from '@nitrostack/core';
import { WorkforceService } from './workforce.service.js';
import { WorkforceTools } from './workforce.tools.js';

@Module({
    name: 'workforce',
    description: 'Workforce constraints MCP module',
    controllers: [WorkforceTools],
    providers: [WorkforceService],
})
export class WorkforceModule { }