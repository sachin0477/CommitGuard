import { ToolDecorator as Tool, Injectable, ExecutionContext, z } from '@nitrostack/core';
import { FinanceService } from './finance.service.js';

const ContractSchema = z.object({
    customerId: z.string().describe('Customer identifier')
});

@Injectable({ deps: [FinanceService] })
export class FinanceTools {

    constructor(private readonly financeService: FinanceService) { }

    @Tool({
        name: 'get_contract_terms',
        description: 'Returns contract terms including penalty and breach tolerance',
        inputSchema: ContractSchema,
        examples: {
            request: { customerId: 'CUST-001' },
            response: {
                customerTier: 'STRATEGIC',
                penaltyPercent: 15,
                breachTolerance: 0.25
            }
        }
    })
    async getContractTerms(args: z.infer<typeof ContractSchema>, ctx: ExecutionContext) {

        const terms = this.financeService.getContractTerms(args.customerId);

        ctx.logger.info('Fetched contract terms', { ...terms });

        return terms;
    }
}