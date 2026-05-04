import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { ProductionModule } from './modules/production/production.module.js';
import { SupplierModule } from './modules/supplier/supplier.module.js';
import { WorkforceModule } from './modules/workforce/workforce.module.js';
import { FinanceModule } from './modules/finance/finance.module.js';
import { CommitGuardModule } from './modules/commitguard/commitguard.module.js';

@McpApp({
    module: AppModule,
    server: {
        name: 'commitguard',
        version: '1.0.0'
    },
    logging: {
        level: 'info'
    }
})
@Module({
    name: 'commitguard',
    description: 'Commitment-time operational risk arbitration engine',
    imports: [
        ConfigModule.forRoot(),
        ProductionModule,
        SupplierModule,
        WorkforceModule,
        FinanceModule,
        CommitGuardModule
    ],
})
export class AppModule { }
