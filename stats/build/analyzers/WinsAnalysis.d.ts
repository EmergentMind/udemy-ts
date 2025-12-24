import { Analyzer } from "../Summary";
import { MatchData } from "../MatchData";
export declare class WinsAnalysis implements Analyzer {
  teamName: string;
  constructor(teamName: string);
  run(matches: MatchData[]): string;
}
//# sourceMappingURL=WinsAnalysis.d.ts.map
