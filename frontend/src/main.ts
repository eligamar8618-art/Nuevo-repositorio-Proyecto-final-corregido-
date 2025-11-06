// frontend/src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // 👈 CAMBIO AQUÍ: Importar AppComponent

bootstrapApplication(AppComponent, appConfig) // 👈 CAMBIO AQUÍ: Usar AppComponent
  .catch((err) => console.error(err));