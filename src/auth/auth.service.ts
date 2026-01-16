import { Injectable, UnauthorizedException } from '@nestjs/common';


@Injectable()
export class AuthService {
    login(username: string, password: string) {
        if (username === 'admin' && password === 'admin') {
            return {
                token: 'fake-jwt-token-admin',
                user: {
                    name: 'Administrador',
                    role: 'ADMIN',
                },
            };
        }


        throw new UnauthorizedException('Credenciais inválidas');
    }

    getUserInfo(token: string) {
        if (token === 'fake-jwt-token-admin') {
            return {
                name: 'Administrador',
                role: 'ADMIN',
                email:"admin@example.com",
                rendaMensal: 10000,
            };
        }

        throw new UnauthorizedException('Token inválido');

    }
}