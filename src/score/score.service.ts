import { Injectable } from "@nestjs/common";
import { ScoreAdapter } from "./score.adapter";


@Injectable()
export class ScoreService {
    constructor(private readonly scoreAdapter: ScoreAdapter) { }
    listarScores(request) {
        return this.scoreAdapter.listarScores(request);
    }
}