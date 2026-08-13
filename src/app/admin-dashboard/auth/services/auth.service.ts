import { computed, inject, Injectable, signal } from '@angular/core';
import { User } from '../interfaces/user.interface';
import { HttpClient } from '@angular/common/http';
import { Auth } from '@products/interfaces/auth.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { rxResource } from '@angular/core/rxjs-interop';

type UseStatus = 'checking' | 'authenticated' | 'unauthenticated';
const baseUrl = environment.baseUrl;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _useStaus = signal<UseStatus>('checking');
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(localStorage.getItem('token'));

  private http = inject(HttpClient);

  ckeckStatus = rxResource({
    stream: () => this.checkStatus(),
  });

  useStatus = computed<UseStatus>(() => {
    if (this._useStaus() === 'checking') return 'checking';
    if (this._useStaus() === 'authenticated') return 'authenticated';
    return 'unauthenticated';
  });
  user = computed<User | null>(() => this._user());
  token = computed<string | null>(() => this._token());

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<Auth>(`${baseUrl}api/auth/login`, { email, password }).pipe(
      map((resp) => this.handleAuthSuccess(resp)),
      catchError((err: any) => this.handleAuthError(err)),
    );
  }
  register(fullName: string, email: string, password: string): Observable<boolean> {
    return this.http.post<Auth>(`${baseUrl}api/auth/register`, { fullName, email, password }).pipe(
      map((resp) => this.handleAuthSuccess(resp)),
      map(() => {
        console.log(fullName, email, password);
        return true;
      }),
      catchError((err: any) => this.handleAuthError(err)),
    );
  }
  checkStatus(): Observable<boolean> {
    const token = localStorage.getItem('token');
    if (!token) return of(false);

    return this.http.get<Auth>(`${baseUrl}api/auth/check-status`).pipe(
      map((resp) => this.handleAuthSuccess(resp)),
      catchError((err: any) => this.handleAuthError(err)),
    );
  }

  logout() {
    this._useStaus.set('unauthenticated');
    this._user.set(null);
    this._token.set(null);
    localStorage.removeItem('token');
  }

  private handleAuthSuccess({ user, token }: Auth) {
    this._useStaus.set('authenticated');
    this._user.set(user);
    this._token.set(token);
    localStorage.setItem('token', token);
    return true;
  }
  private handleAuthError(error: any) {
    this.logout();
    return of(false);
  }
}
