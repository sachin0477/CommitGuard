import { ToolDecorator as Tool, Injectable, ExecutionContext, z } from '@nitrostack/core';
import { SupplierService } from './supplier.service.js';

const SupplierSchema = z.object({
    supplierId: z.string().describe('Supplier identifier')
});

@Injectable({ deps: [SupplierService] })
export class SupplierTools {

    constructor(private readonly supplierService: SupplierService) { }

    @Tool({
        name: 'get_supplier_reliability',
        description: 'Returns supplier delay probability and risk level',
        inputSchema: SupplierSchema,
        examples: {
            request: { supplierId: 'SUP-ACME' },
            response: {
                delayProbability: 0.4,
                riskLevel: 'HIGH'
            }
        }
    })
    async getSupplierReliability(args: z.infer<typeof SupplierSchema>, ctx: ExecutionContext) {

        const data = this.supplierService.getSupplierReliability(args.supplierId);

        ctx.logger.info('Fetched supplier reliability', {
            supplierId: args.supplierId,
            ...data
        });

        return data;
    }
}