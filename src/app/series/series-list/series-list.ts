import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie } from '../serie.model';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  imports: [CommonModule],
  templateUrl: './series-list.html',
  styleUrl: './series-list.css'
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons: number = 0;
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.loadSeries();
  }

  loadSeries(): void {
    this.isLoading = true;
    this.seriesService.getSeries().subscribe({
      next: (data: Serie[]) => {
        this.series = data;
        this.averageSeasons = this.seriesService.calculateAverageSeasons(data);
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading series:', error);
        this.errorMessage = `Error al cargar las series: ${error.status ? 'Error ' + error.status : 'Problema de conexión'}. Intentando con datos locales...`;
        this.isLoading = false;
      }
    });
  }
}
