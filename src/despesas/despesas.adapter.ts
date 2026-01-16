import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConexaoAdapter } from 'src/conexao/conexao.adapter';


@Injectable()
export class DespesasAdapter {
    constructor(private readonly conexaoAdapter: ConexaoAdapter) { }
    
    async listarDespesas(request) {
        return await this.conexaoAdapter.Get<any>(process.env.SERVICE_DESPESAS_URL ?? '', { params: request });
    }

    async criarDespesas(body) {
        return await this.conexaoAdapter.Post<any>(process.env.SERVICE_DESPESAS_URL ?? '', body);
    }

    async deletarDespesas(id: string) {
        return await this.conexaoAdapter.Delete<any>(`${process.env.SERVICE_DESPESAS_URL ?? ''}/${id}`);
    }

    async atualizarDespesas(id: string, body: any) {
        return await this.conexaoAdapter.Put<any>(`${process.env.SERVICE_DESPESAS_URL ?? ''}/${id}`, body);
    }
}