import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConexaoAdapter } from 'src/conexao/conexao.adapter';


@Injectable()
export class ScoreAdapter {
    constructor(private readonly conexaoAdapter: ConexaoAdapter) { }
    
    listarScores(request) {
        return this.conexaoAdapter.Get<any>(process.env.SERVICE_SCORE_URL ?? '', { params: request });
    }
}