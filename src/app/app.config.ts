import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // <--- Cambiado
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // <--- Cambiado aquí también
    provideRouter(routes),
    provideHttpClient()
  ]
};