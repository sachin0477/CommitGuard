import { Module } from '@nitrostack/core';
import { PizzazService } from './pizzaz.service.js';
import { PizzazTools } from './pizzaz.tools.js';

@Module({
    name: 'pizzaz',
    description: 'Pizza shop finder module',
    controllers: [PizzazTools],
    providers: [PizzazService],
})
export class PizzazModule { }
