import { Module } from '@nitrostack/core';
import { CommitGuardService } from './commitguard.service.js';
import { CommitGuardTools } from './commitguard.tools.js';
import { CommitGuardPrompts } from './commitguard.prompts.js';

@Module({
    name: 'commitguard',
    description: 'Commitment-time economic arbitration engine',
    controllers: [CommitGuardTools, CommitGuardPrompts],
    providers: [CommitGuardService],
})
export class CommitGuardModule { }