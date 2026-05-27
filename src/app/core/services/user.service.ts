import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  RecordsResponse,
  UsersResponse,
  User,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly baseUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  /** Fetch current user's profile */
  getProfile(): Observable<{ user: User }> {
    return this.http.get<{ user: User }>(`${this.baseUrl}/me`);
  }

  /**
   * Fetch records for the authenticated user.
   * @param delayMs - artificial API delay in ms (demonstrates async processing)
   */
  getRecords(delayMs: number = 0): Observable<RecordsResponse> {
    let params = new HttpParams();
    if (delayMs > 0) {
      params = params.set('delay', delayMs.toString());
    }
    return this.http.get<RecordsResponse>(`${this.baseUrl}/records`, { params });
  }

  // ──── Admin endpoints ────

  /** List all users (admin only) */
  getAllUsers(): Observable<UsersResponse> {
    return this.http.get<UsersResponse>(this.baseUrl);
  }

  /** Create a new user (admin only) */
  createUser(userData: Partial<User> & { password: string }): Observable<{ message: string; user: User }> {
    return this.http.post<{ message: string; user: User }>(
      `${environment.apiUrl}/auth/register`,
      userData
    );
  }

  /** Update user (admin only) */
  updateUser(id: string, updates: Partial<User>): Observable<{ message: string; user: User }> {
    return this.http.put<{ message: string; user: User }>(
      `${this.baseUrl}/${id}`,
      updates
    );
  }

  /** Delete user (admin only) */
  deleteUser(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${id}`);
  }
}
