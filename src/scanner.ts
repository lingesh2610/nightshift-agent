import * as fs from 'fs';
import * as path from 'path';

export interface Finding {
    file: string;
    line: number;
    pattern: string;
    snippet: string;
}

export class ScannerAgent {
    private patterns = [
        { name: 'API_KEY', regex: /FAKE_[a-zA-Z0-9]{20}/g },
        { name: 'DEBUG_TRUE', regex: /debug\s*=\s*true/gi },
        { name: 'SQL_INJECTION', regex: /\+ userId/g },
        { name: 'PLACEHOLDER', regex: /\{\{.*\}\}/g }
    ];

    scanFile(filePath: string): Finding[] {
        const findings: Finding[] = [];
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n');

        lines.forEach((line, index) => {
            this.patterns.forEach(p => {
                if (p.regex.test(line)) {
                    findings.push({
                        file: filePath,
                        line: index + 1,
                        pattern: p.name,
                        snippet: line.trim().substring(0, 20) + '...'
                    });
                }
            });
        });
        return findings;
    }
}
