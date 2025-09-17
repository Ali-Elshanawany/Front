import { environment } from './../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IDecode } from '../Interface/idecode';
import { jwtDecode } from 'jwt-decode';
import { ILoginDto } from '../Interface/LoginDto';
import { IGenericResponse } from '../Interface/GenericResponse';
import { AuthDto } from '../Interface/authDto';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly Refresh_TOKEN_KEY = 'refresh_token';
  private readonly API_URL = `${environment.apiUrl}/api/Auth`;

  constructor(private http: HttpClient) {}

  login(loginDto: ILoginDto): Observable<IGenericResponse<AuthDto>> {
    return this.http.post<IGenericResponse<AuthDto>>(`${this.API_URL}/login`, loginDto);
  }

  saveToken(token: string, refresh_token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.Refresh_TOKEN_KEY, refresh_token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
  getRefreshToken(): string | null {
    return localStorage.getItem(this.Refresh_TOKEN_KEY);
  }

  refreshToken(): Observable<IGenericResponse<AuthDto>> {
    const token = this.getToken();
    const refreshToken = this.getRefreshToken();

    return this.http.post<IGenericResponse<AuthDto>>(`${this.API_URL}/refreshToken`,{refreshToken});
  }

  decodeToken(): IDecode | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      return jwtDecode<IDecode>(token);
    } catch (e) {
      console.error('Invalid token', e);
      return null;
    }
  }

  getUser(): any {
    const decoded = this.decodeToken();
    return decoded ? decoded : null;
  }

  isLoggedIn(): boolean {
    const decoded = this.decodeToken();
    if (!decoded) return false;

    const expiry = decoded.exp * 1000;
    return Date.now() < expiry;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.Refresh_TOKEN_KEY);
  }
}
