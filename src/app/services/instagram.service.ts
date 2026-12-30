import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface InstagramMedia {
  id: string;
  caption: string;
  media_type: string;
  media_url: string;
  permalink: string;
  thumbnail_url?: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class InstagramService {
  // Toujours passer par la fonction Netlify : elle seule connaît le jeton
  // Instagram, qui ne doit jamais se trouver dans le code envoyé au navigateur.
  // En local, on appelle celle du site en ligne.
  private readonly functionUrl =
    (window.location.hostname === 'localhost' ? 'https://manjocarn.com' : '') +
    '/.netlify/functions/instagram';

  constructor(private http: HttpClient) {}

  getMedia(limit: number = 9): Observable<InstagramMedia[]> {
    const apiUrl = `${this.functionUrl}?limit=${limit}`;

    return this.http.get<any>(apiUrl).pipe(
      map(response => {
        // Gérer à la fois la réponse directe de l'API et celle de notre fonction Netlify
        return response.data || response || [];
      })
    );
  }
}