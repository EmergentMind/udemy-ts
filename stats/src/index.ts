import { MatchReaderTest as MatchReader } from "./MatchReader";
import { ConsoleReport } from "./reportTargets/ConsoleReport";
import { WinsAnalysis } from "./analyzers/WinsAnalysis";
import { Summary } from "./Summary";

const matchReader = MatchReader.fromCsv("football.csv");
matchReader.load();

const summary = new Summary(
  new WinsAnalysis("Man United"),
  new ConsoleReport(),
);

const summaryUsingStatic = Summary.winsAnalysisWithHtmlReport("Arsenal");
summary.buildAndPrintReport(matchReader.matches);
summaryUsingStatic.buildAndPrintReport(matchReader.matches);
