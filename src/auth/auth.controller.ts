import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Get('login')
    loginGet(@Param() params) {
        return this.authService.getUserInfo(params.token);
    }

    @Post('login')
    login(@Body() body: LoginDto) {
        return this.authService.login(body.username, body.password);
    }

    @Get('user-summary')
    async getSummary() {
        return {
            saldoAtual: 5230.75,
            gastosMes: 1450.20,
            boletosPendentes: 2,
            cartao: {
                utilizado: 1200,
                limiteTotal: 4000
            },
            score: {
                valor: 845,
                nivel: 'BAIXO'
            }
        }
    }
}