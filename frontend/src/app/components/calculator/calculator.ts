import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Calculator } from '../../services/calculator';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.html',
  styleUrls: ['./calculator.css']
})
export class CalculatorComponent {
  private calculatorService = inject(Calculator);

  // Modo 1: Valor -> Percentual
  salario1: number | null = null;
  valorPensao1: number | null = null;
  resultadoPercentual: number | null = null;

  // Modo 2: Percentual -> Valor
  salario2: number | null = null;
  percentual2: number | null = null;
  resultadoValorPensao: number | null = null;

  // Modo 3: Valor -> Causa
  valorPensao3: number | null = null;
  resultadoValorCausa: number | null = null;

  async calcularPercentual() {
    if (this.salario1 && this.valorPensao1) {
      try {
        const res = await firstValueFrom(this.calculatorService.calcularValorParaPercentual(this.valorPensao1, this.salario1));
        this.resultadoPercentual = res.percentual;
      } catch (e) {
        console.error('Erro ao calcular percentual', e);
      }
    }
  }

  async calcularValorDaPensao() {
    if (this.salario2 && this.percentual2) {
      try {
        const res = await firstValueFrom(this.calculatorService.calcularPercentualParaValor(this.percentual2, this.salario2));
        this.resultadoValorPensao = res.valorPensao;
      } catch (e) {
        console.error('Erro ao calcular valor da pensão', e);
      }
    }
  }

  async calcularValorCausa() {
    if (this.valorPensao3) {
      try {
        const res = await firstValueFrom(this.calculatorService.calcularValorCausa(this.valorPensao3));
        this.resultadoValorCausa = res.valorCausa;
      } catch (e) {
        console.error('Erro ao calcular valor da causa', e);
      }
    }
  }

  // Helper formatting method
  formatCurrency(value: number | null): string {
    if (value === null) return '';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }
}
