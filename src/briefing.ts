import * as fs from 'fs';
import { ScoredFinding } from './scorer';

export class BriefingAgent {
    updateBriefing(findings: ScoredFinding[], scanCount: number) {
        const report = `
# Morning Report
Timestamp: ${new Date().toISOString()}
Files Scanned: ${scanCount}
Total Findings: ${findings.length}

## Findings
${findings.map(f => `- [${f.severity}] ${f.file}:${f.line} - ${f.reason}`).join('\n')}
`;
        fs.writeFileSync('./reports/morning-report.md', report);
    }
}
