import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/api.models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  users = signal<User[]>([]);
  isLoading = signal(true);
  showCreateModal = signal(false);
  showEditModal = signal(false);
  editingUser = signal<User | null>(null);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  createForm: FormGroup;
  editForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService
  ) {
    this.createForm = this.fb.group({
      userId: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      role: ['General User', Validators.required],
      department: ['General'],
    });

    this.editForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      department: [''],
      isActive: [true],
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading.set(true);
    this.userService.getAllUsers().subscribe({
      next: (res) => {
        this.users.set(res.users);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Failed to load users');
      },
    });
  }

  openCreateModal(): void {
    this.createForm.reset({ role: 'General User', department: 'General' });
    this.showCreateModal.set(true);
    this.clearMessages();
  }

  openEditModal(user: User): void {
    this.editingUser.set(user);
    this.editForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      department: user.department,
      isActive: user.isActive,
    });
    this.showEditModal.set(true);
    this.clearMessages();
  }

  closeModals(): void {
    this.showCreateModal.set(false);
    this.showEditModal.set(false);
    this.editingUser.set(null);
  }

  createUser(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }

    this.userService.createUser(this.createForm.value).subscribe({
      next: () => {
        this.successMessage.set('User created successfully');
        this.closeModals();
        this.loadUsers();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to create user');
      },
    });
  }

  updateUser(): void {
    if (this.editForm.invalid || !this.editingUser()) return;

    this.userService
      .updateUser(this.editingUser()!._id, this.editForm.value)
      .subscribe({
        next: () => {
          this.successMessage.set('User updated successfully');
          this.closeModals();
          this.loadUsers();
        },
        error: (err) => {
          this.errorMessage.set(err.error?.message || 'Failed to update user');
        },
      });
  }

  deleteUser(user: User): void {
    if (!confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
      return;
    }

    this.userService.deleteUser(user._id).subscribe({
      next: () => {
        this.successMessage.set('User deleted');
        this.loadUsers();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to delete user');
      },
    });
  }

  logout(): void {
    this.authService.logout();
  }

  private clearMessages(): void {
    this.successMessage.set(null);
    this.errorMessage.set(null);
  }
}
