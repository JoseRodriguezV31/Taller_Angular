import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Serie } from './serie.model';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private apiUrl = 'https://gist.githubusercontent.com/josejbocanegra/06d3631ceea26a932f844b5be2b8bfcc/raw/02635bc21f15d639488537fb778b61c91ee1cc40/series.json';
  private localUrl = 'assets/series.json';

  constructor(private http: HttpClient) { }

  getSeries(): Observable<Serie[]> {
    // Intenta primero con la API externa, si falla usa datos locales
    return this.http.get<Serie[]>(this.apiUrl).pipe(
      catchError(error => {
        console.warn('Error loading from external API, using local data:', error);
        return this.http.get<Serie[]>(this.localUrl);
      })
    );
  }

  calculateAverageSeasons(series: Serie[]): number {
    if (!series || series.length === 0) {
      return 0;
    }
    
    const totalSeasons = series.reduce((sum, serie) => sum + serie.seasons, 0);
    return Math.round((totalSeasons / series.length) * 10) / 10; // Redondea a 1 decimal
  }
}