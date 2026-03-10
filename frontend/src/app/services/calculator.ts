import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Calculator {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/calcular';

  calcularValorParaPercentual(valorPensao: number, salario: number): Observable<{ percentual: number }> {
    return this.http.post<{ percentual: number }>(`${this.apiUrl}/valor-para-percentual`, { valorPensao, salario });
  }

  calcularPercentualParaValor(percentual: number, salario: number): Observable<{ valorPensao: number }> {
    return this.http.post<{ valorPensao: number }>(`${this.apiUrl}/percentual-para-valor`, { percentual, salario });
  }

  calcularValorCausa(valorPensao: number): Observable<{ valorCausa: number }> {
    return this.http.post<{ valorCausa: number }>(`${this.apiUrl}/valor-causa`, { valorPensao });
  }
}
