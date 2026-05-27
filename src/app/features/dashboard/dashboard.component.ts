import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../core/services/user.service';
import { User, RecordItem } from '../../core/models/api.models';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, StatusBadgeComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  user = signal<User | null>(null);
  records = signal<RecordItem[]>([]);
  isLoadingProfile = signal(true);
  isLoadingRecords = signal(true);
  apiDelay = signal(0);
  appliedDelay = signal(0);
  errorMessage = signal<string | null>(null);

  isAdmin = this.authService.isAdmin;

  /** Stats derived from records */
  stats = computed(() => {
    const recs = this.records();
    return {
      total: recs.length,
      verified: recs.filter((r) => r.status === 'verified').length,
      pending: recs.filter((r) => r.status === 'pending').length,
      rejected: recs.filter((r) => r.status === 'rejected').length,
    };
  });

  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadRecords();
  }

  loadProfile(): void {
    this.isLoadingProfile.set(true);
    this.userService.getProfile().subscribe({
      next: (res) => {
        this.user.set(res.user);
        this.isLoadingProfile.set(false);
      },
      error: () => {
        this.isLoadingProfile.set(false);
        this.errorMessage.set('Failed to load profile');
      },
    });
  }

  loadRecords(): void {
    this.isLoadingRecords.set(true);
    this.errorMessage.set(null);

    this.userService.getRecords(this.apiDelay()).subscribe({
      next: (res) => {
        this.records.set(res.records);
        this.appliedDelay.set(res.appliedDelay);
        this.isLoadingRecords.set(false);
      },
      error: () => {
        this.isLoadingRecords.set(false);
        this.errorMessage.set('Failed to load records');
      },
    });
  }

  /** Reload records with the configured delay */
  reloadWithDelay(): void {
    this.loadRecords();
  }

  logout(): void {
    this.authService.logout();
  }
}
