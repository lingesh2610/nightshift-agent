import * as fs from 'fs';
import { ScannerAgent } from './scanner';
import { ConfigLinter } from './linter';
import { RiskScoringAgent } from './scorer';
import { BriefingAgent } from './briefing';
import { CheckpointManager } from './checkpoint';
import { Logger } from './logger';
import { ReportGenerator } from './report';

const scanner = new ScannerAgent();
const linter = new ConfigLinter();
const scorer = new RiskScoringAgent();
const briefing = new BriefingAgent();
const checkpoint = new CheckpointManager();
const logger = new Logger();
const report = new ReportGenerator();

const files = fs.readdirSync('./sample-repo').map(f => `./sample-repo/${f}`);
let allFindings: any[] = [];

files.forEach(f => {
    logger.log(`Scanning file: ${f}`);
    if (f.endsWith('.json')) {
        const lintIssues = linter.lint(f);
    }
    const findings = scanner.scanFile(f);
    const scored = scorer.score(findings);
    allFindings = allFindings.concat(scored);
});

checkpoint.save(allFindings);
report.generate(allFindings);
logger.log('Scan complete.');

briefing.updateBriefing(allFindings, files.length);
console.log('Scan complete. Report generated.');
