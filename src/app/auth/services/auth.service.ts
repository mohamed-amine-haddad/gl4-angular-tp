import { Injectable, inject, computed, signal } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { HttpClient } from '@angular/common/http';
import { API } from '../../../config/api.config';
import { Observable, tap } from 'rxjs';
import { User } from '../model/user';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  // État : null = non authentifié. La valeur initiale recharge la session.
  private readonly _user = signal<User | null>(this.loadUser());
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) => {
        // response.id est le token, response.userId est l'id de l'utilisateur
        const user: User = { id: response.userId, email: credentials.email };
        localStorage.setItem(TOKEN_KEY, response.id);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this._user.set(user);
      })
    );
  }

  signup(credentials: CredentialsDto): Observable<User> {
    return this.http.post<User>(API.signup, credentials);
  }

  logout(): void {
    this.clearStorage();
    this._user.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private loadUser(): User | null {
    const token = localStorage.getItem(TOKEN_KEY);
    const user = localStorage.getItem(USER_KEY);
    if (token && user) {
      try {
        return JSON.parse(user) as User;
      } catch {
        // JSON invalide : on repart d'une session vide
      }
    }
    this.clearStorage();
    return null;
  }

  private clearStorage(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}
