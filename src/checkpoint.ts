import * as fs from 'fs';
import * as path from 'path';

export class CheckpointManager {
    private checkpointPath = path.join('state', 'checkpoint.json');

    save(data: any): void {
        const checkpoint = {
            timestamp: new Date().toISOString(),
            data
        };
        fs.writeFileSync(this.checkpointPath, JSON.stringify(checkpoint, null, 2));
    }
}
