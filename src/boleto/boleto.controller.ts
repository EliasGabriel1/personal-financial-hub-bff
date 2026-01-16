import { Controller, Get } from '@nestjs/common';


@Controller('boletos')
export class BoletoController {
    @Get()
    findAll() {
        return [];
    }
}


@Controller('cartao')
export class CardController {
    @Get()
    findAll() {
        return [];
    }
}


@Controller('score')
export class ScoreController {
    @Get()
    findAll() {
        return {};
    }
}


@Controller('dashboard')
export class DashboardController {
    @Get()
    getDashboard() {
        return {};
    }
}