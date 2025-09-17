import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { IGenericResponse, PaginatedDataDto } from '../Interface/GenericResponse';
import { Observable } from 'rxjs';
import { ProductDto } from '../Interface/products';
import { LoginService } from './login';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly API_URL = `${environment.apiUrl}/api/Product`;
  constructor(private http: HttpClient, private loginService: LoginService) { }


getProducts(): Observable<IGenericResponse<ProductDto[]>> {
  return this.http.get<IGenericResponse<ProductDto[]>>(`${this.API_URL}`);
}





}
