import { Injectable, UnauthorizedException } from '@nestjs/common';
import { DespesasAdapter } from './despesas.adapter';


@Injectable()
export class DespesasService {
    constructor(private readonly despesasAdapter: DespesasAdapter) { }

    async listarDespesas(request) {
        return await this.despesasAdapter.listarDespesas(request);
    }
    async criarDespesas(body) {
        return await this.despesasAdapter.criarDespesas(body);
    }

    async deletarDespesas(id: string) {
        return await this.despesasAdapter.deletarDespesas(id);
    }

    async atualizarDespesas(id: string, body: any) {
        return await this.despesasAdapter.atualizarDespesas(id, body);
    }
}