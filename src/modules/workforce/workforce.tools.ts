import { ToolDecorator as Tool, Injectable, ExecutionContext, z } from '@nitrostack/core';
import { WorkforceService } from './workforce.service.js';

const WorkforceSchema = z.object({});

@Injectable({ deps: [WorkforceService] })
export class WorkforceTools {

    constructor(private readonly workforceService: WorkforceService) { }

    @Tool({
        name: 'get_workforce_constraints',
        description: 'Returns workforce overtime availability and cost',
        inputSchema: WorkforceSchema,
        examples: {
            request: {},
            response: {
                overtimeAvailable: true,
                overtimeCost: 2000
            }
        }
    })
    async getWorkforceConstraints(args: z.infer<typeof WorkforceSchema>, ctx: ExecutionContext) {

        const constraints = this.workforceService.getWorkforceConstraints();

        ctx.logger.info('Fetched workforce constraints', { ...constraints });

        return constraints;
    }
}