import { Finding } from './scanner';

export interface ScoredFinding extends Finding {
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    reason: string;
    remediation: string;
}

export class RiskScoringAgent {
    score(findings: Finding[]): ScoredFinding[] {
        return findings.map(f => {
            let severity: 'Critical' | 'High' | 'Medium' | 'Low' = 'Medium';
            let reason = 'Potential security issue detected.';
            let remediation = 'Review and sanitize input/configuration.';

            if (f.pattern === 'API_KEY') {
                severity = 'Critical';
                reason = 'Hardcoded API key detected.';
                remediation = 'Use environment variables instead of hardcoding.';
            } else if (f.pattern === 'SQL_INJECTION') {
                severity = 'High';
                reason = 'Potential SQL injection via raw concatenation.';
                remediation = 'Use parameterized queries.';
            }

            return { ...f, severity, reason, remediation };
        });
    }
}
