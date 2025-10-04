import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { POKEMONS } from './pokemon/mock-pokemon-list';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  constructor() {
    console.log('🟢 InMemoryDataService chargé !');
  }

  createDb() {
    console.log('🟢 InMemoryDataService: création de la base de données...');
    
    const pokemons = POKEMONS ;

    console.log('🟢 Liste des Pokémon:', pokemons);
    return { pokemons };
  }
  updateDb(){
    
  }
}
