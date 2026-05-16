import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Cambiado de AppComponent a App
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

bootstrapApplication(App, appConfig) // Usamos la clase App aquí también
  .catch((err) => console.error(err));