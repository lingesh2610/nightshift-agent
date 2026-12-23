import * as fs from 'fs';
import * as path from 'path';

export class ReportGenerator {
    generate(findings: any[]): void {
        const reportPath = 'report.md';
        let content = '# Security Scan Summary\n\n';
        content += `Date: ${new Date().toISOString()}\n\n`;
        content += '| File | Line | Pattern |\n| --- | --- | --- |\n';
        
        findings.forEach(f => {
            content += `| ${f.file} | ${f.line} | ${f.pattern} |\n`;
        });
        
        fs.writeFileSync(reportPath, content);
    }
}
