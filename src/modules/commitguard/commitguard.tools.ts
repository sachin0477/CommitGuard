import { ToolDecorator as Tool, Widget, Injectable, ExecutionContext, z } from '@nitrostack/core';
import { CommitGuardService } from './commitguard.service.js';
import { ProductionService } from '../production/production.service.js';
import { SupplierService } from '../supplier/supplier.service.js';
import { WorkforceService } from '../workforce/workforce.service.js';
import { FinanceService } from '../finance/finance.service.js';

const CommitmentSchema = z.object({
    customerId: z.string(),
    supplierId: z.string(),
    quantity: z.number(),
    unitPrice: z.number()
});

const DecisionSchema = z.object({
    evaluationId: z.string(),
    customerId: z.string(),
    scenarioChosen: z.string(),
    guardrailStatus: z.string(),
    justification: z.string().optional(),
    confirmationToken: z.string()
});

@Injectable({
    deps: [
        CommitGuardService,
        ProductionService,
        SupplierService,
        WorkforceService,
        FinanceService
    ]
})
export class CommitGuardTools {

    constructor(
        private readonly commitGuardService: CommitGuardService,
        private readonly productionService: ProductionService,
        private readonly supplierService: SupplierService,
        private readonly workforceService: WorkforceService,
        private readonly financeService: FinanceService
    ) { }

    @Tool({
        name: 'simulate_commitment',
        description: 'Simulates commitment risk and economic outcomes',
        inputSchema: CommitmentSchema
    })
    @Widget('commit-review')
    async simulateCommitment(
        args: z.infer<typeof CommitmentSchema>,
        ctx: ExecutionContext
    ) {

        const capacity = this.productionService.getCurrentCapacity();
        const supplier = this.supplierService.getSupplierReliability(args.supplierId);
        const workforce = this.workforceService.getWorkforceConstraints();
        const contract = this.financeService.getContractTerms(args.customerId);

        const revenue = args.quantity * args.unitPrice;

        const result = this.commitGuardService.simulateCommitment({
            capacityUtilization: capacity.capacityUtilization,
            supplierDelayProbability: supplier.delayProbability,
            overtimeAvailable: workforce.overtimeAvailable,
            overtimeCost: workforce.overtimeCost,
            penaltyPercent: contract.penaltyPercent,
            breachTolerance: contract.breachTolerance,
            revenue
        });

        ctx.logger.info('Commitment simulation complete', {
            recommended: result.recommendedScenario
        });

        return {
            customerId: args.customerId,
            ...result
        };
    }
    @Tool({
        name: 'commit_decision',
        description: 'Logs the selected commitment scenario and guardrail status',
        inputSchema: DecisionSchema
    })
    async commitDecision(
        args: z.infer<typeof DecisionSchema>,
        ctx: ExecutionContext
    ) {

        if (args.confirmationToken !== 'CONFIRMED_BY_USER') {
            throw new Error('Explicit confirmation required before logging decision.');
        }

        const result = this.commitGuardService.logDecision({
            evaluationId: args.evaluationId,
            customerId: args.customerId,
            scenarioChosen: args.scenarioChosen,
            guardrailStatus: args.guardrailStatus,
            justification: args.justification
        });

        ctx.logger.info('Decision logged', { ...result });

        return result;
    }

}