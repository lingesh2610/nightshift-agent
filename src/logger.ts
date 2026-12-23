import * as fs from 'fs';
import * as path from 'path';

export class Logger {
    private logPath = path.join('logs', 'night-shift.log');

    log(message: string): void {
        const entry = `${new Date().toISOString()} - ${message}\n`;
        fs.appendFileSync(this.logPath, entry);
    }
}
