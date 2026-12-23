import * as fs from 'fs';

export interface ConfigIssue {
    file: string;
    issue: string;
}

export class ConfigLinter {
    lint(configPath: string): ConfigIssue[] {
        const issues: ConfigIssue[] = [];
        try {
            const content = fs.readFileSync(configPath, 'utf-8');
            const config = JSON.parse(content);
            
            // Example linting rule: ensure 'version' is present
            if (!config.version) {
                issues.push({ file: configPath, issue: 'Missing version field' });
            }
        } catch (e) {
            issues.push({ file: configPath, issue: 'Invalid JSON format' });
        }
        return issues;
    }
}
