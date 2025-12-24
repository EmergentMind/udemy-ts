"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const MatchReader_1 = require("./MatchReader");
const ConsoleReport_1 = require("./reportTargets/ConsoleReport");
const WinsAnalysis_1 = require("./analyzers/WinsAnalysis");
const Summary_1 = require("./Summary");
const matchReader = MatchReader_1.MatchReader.fromCsv("football.csv");
matchReader.load();
const summary = new Summary_1.Summary(
  new WinsAnalysis_1.WinsAnalysis("Man United"),
  new ConsoleReport_1.ConsoleReport(),
);
const summaryUsingStatic =
  Summary_1.Summary.winsAnalysisWithHtmlReport("Arsenal");
summary.buildAndPrintReport(matchReader.matches);
summaryUsingStatic.buildAndPrintReport(matchReader.matches);
//# sourceMappingURL=index.js.map
