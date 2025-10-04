import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryDataService } from './in-memory-data.service';
import { importProvidersFrom } from '@angular/core';

export const inMemoryProviders = [
  provideHttpClient(withInterceptorsFromDi()),
  importProvidersFrom(
    HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {
      delay: 2000,
      dataEncapsulation: false
    })
  )
];
