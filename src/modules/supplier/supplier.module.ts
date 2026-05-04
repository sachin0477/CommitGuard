import { Module } from '@nitrostack/core';
import { SupplierService } from './supplier.service.js';
import { SupplierTools } from './supplier.tools.js';

@Module({
    name: 'supplier',
    description: 'Supplier reliability MCP module',
    controllers: [SupplierTools],
    providers: [SupplierService],
})
export class SupplierModule { }