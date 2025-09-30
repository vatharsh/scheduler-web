import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-scheduler-page',
  imports: [CommonModule],
  template: `
    <div style="padding:16px">
      <h2>Scheduler</h2>
      <p>Syncfusion Scheduler will be mounted here in Phase 8.</p>
      <p>API Base is configured via <code>environment.ts</code>.</p>
    </div>
  `
})
export class SchedulerPageComponent {}
