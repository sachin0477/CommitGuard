import { Module } from '@nitrostack/core';
import { ProductionService } from './production.service.js';
import { ProductionTools } from './production.tools.js';

@Module({
    name: 'production',
    description: 'Production capacity MCP module',
    controllers: [ProductionTools],
    providers: [ProductionService],
})
export class ProductionModule { }