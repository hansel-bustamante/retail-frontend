import { Component, OnInit, signal, afterNextRender, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service'; // Importamos la interfaz
import { Chart } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  // Referencia segura al canvas sin usar getElementById
  @ViewChild('stockChart') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  products = signal<Product[]>([]);
  chart: Chart | undefined;

  constructor(private productService: ProductService) {
    // afterNextRender es la forma más segura de inicializar gráficos en Angular moderno
    afterNextRender(() => {
      if (this.products().length > 0) {
        this.renderChart();
      }
    });
  }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        // Si el renderizado ya ocurrió, actualizamos el gráfico
        if (this.chartCanvas) {
          this.renderChart();
        }
      },
      error: (err) => console.error('Error cargando Laravel:', err)
    });
  }

  renderChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    if (this.chart) this.chart.destroy();

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.products().map(p => p.nombre),
        datasets: [{
          label: 'Stock en Inventario',
          data: this.products().map(p => p.stock),
          backgroundColor: '#001F3F', // Azul Marino Profesional
          borderColor: '#001F3F',
          borderWidth: 1,
          borderRadius: 8, // Bordes redondeados estilo Google
        }]
      },
      options: { 
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              font: {
                family: "'Instrument Sans', sans-serif", // Tu fuente elegida
                size: 14
              }
            }
          }
        }
      }
    });
  }
}