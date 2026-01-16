import { Controller, Get, Query } from '@nestjs/common';
import { ListarScoresDto } from './dto/listar-scores.dto';
import { ScoreService } from './score.service';


@Controller('scores')
export class ScoreController {
    constructor(private readonly scoreService: ScoreService) { }

    @Get()
    listarScores(@Query() query: ListarScoresDto) {
        return this.scoreService.listarScores(query);
    }
}