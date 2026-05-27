import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="statusClass">
      {{ status }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      text-transform: capitalize;
    }
    .status-verified {
      background: rgba(16, 185, 129, 0.12);
      color: #10b981;
    }
    .status-pending {
      background: rgba(245, 158, 11, 0.12);
      color: #f59e0b;
    }
    .status-rejected {
      background: rgba(239, 68, 68, 0.12);
      color: #ef4444;
    }
    .status-in-progress {
      background: rgba(59, 130, 246, 0.12);
      color: #3b82f6;
    }
  `],
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: string;

  get statusClass(): string {
    const normalized = this.status?.toLowerCase().replace(/\s+/g, '-') || '';
    return `status-${normalized}`;
  }
}
