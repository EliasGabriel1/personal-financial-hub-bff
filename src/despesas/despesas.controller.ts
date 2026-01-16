import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { DespesasService } from './despesas.service';


@Controller('despesas')
export class DespesasController {
    constructor(private readonly despesasService: DespesasService) { }

    @Get()
    async listarDespesas(@Query() query: any) {
        return await this.despesasService.listarDespesas(query);
    }

    @Post()
    async criarDespesas(@Body() body: any) {
        return await this.despesasService.criarDespesas(body);
    }

    @Delete()
    async deletarDespesa(@Query('id') id: string) {
        return await this.despesasService.deletarDespesas(id);
    }

    @Put(':id')
    async atualizarDespesa(@Query('id') id: string, @Body() body: any) {
        return await this.despesasService.atualizarDespesas(id, body);
    }
}