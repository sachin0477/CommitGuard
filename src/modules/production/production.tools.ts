import { ToolDecorator as Tool, Injectable, ExecutionContext, z } from '@nitrostack/core';
import { ProductionService } from './production.service.js';

const GetCapacitySchema = z.object({});

@Injectable({ deps: [ProductionService] })
export class ProductionTools {
    constructor(private readonly productionService: ProductionService) { }

    @Tool({
        name: 'get_current_capacity',
        description: 'Returns current production capacity utilization',
        inputSchema: GetCapacitySchema,
        examples: {
            request: {},
            response: {
                capacityUtilization: 92,
                bufferCapacityPercent: 8
            }
        }
    })
    async getCurrentCapacity(args: z.infer<typeof GetCapacitySchema>, ctx: ExecutionContext) {
        const capacity = this.productionService.getCurrentCapacity();

        ctx.logger.info('Fetched production capacity', capacity);

        return capacity;
    }
}

