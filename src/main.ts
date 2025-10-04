import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryDataService } from './app/in-memory-data.service';


console.log('✅ main.ts chargé correctement !');

bootstrapApplication(AppComponent, {
  providers: [

    provideRouter(routes),  // 1️⃣ Toujours en premier
    provideHttpClient(withInterceptorsFromDi()), // ✅ Injection complète de HttpClient
    
    importProvidersFrom(
      HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService)
    ),

  ]
}).catch(err => console.error('❌ Erreur lors du bootstrap:', err));


console.log('🟢 Configuration terminée !');
