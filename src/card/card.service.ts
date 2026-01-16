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
}