import { Injectable, inject } from '@angular/core';
import { Pokemon } from './pokemon';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  //private http = inject(HttpClient);  // Injection du HttpClient
  constructor( private http : HttpClient) {console.log('HttpClient injecté dans PokemonService ✅', http);}

  getPokemonList(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>('api/pokemons').pipe( // ✅ corrigé ici
      tap((pokemonList) => console.table(pokemonList)),
      catchError((error) => {
        console.log(error);
        return of();
      })
    );
  }

  getPokemonById(pokemonId: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`api/pokemons/${pokemonId}`).pipe( // ✅ corrigé ici aussi
      tap((pokemon) => console.table(pokemon)),
      catchError((error) => {
        console.error(error);
        return of();
      })
    );
  }

  searchPokemonList(term : string): Observable<Pokemon[]> {
    
    if(term.length <= 1) {
      return of([]);
    }

    return this.http.get<Pokemon[]>(`api/pokemons/?name=${term}`).pipe(
      tap((pokemon) => console.table(pokemon)),
      catchError((error) => {
        console.error(error);
        return of();
      })
    );
  }

  updatePokemon(pokemon : Pokemon) : Observable<Pokemon> {
    const httpOptions = {
      headers : new HttpHeaders({'Content-Type': 'application/json'})
    };
    return this.http.put<Pokemon>('api/pokemons', pokemon, httpOptions).pipe(
      tap((pokemon) => console.table(pokemon)),
      catchError((error) => {
        console.error(error);
        return of();
      })
    );
  }

   addPokemon(pokemon: Pokemon) :  Observable<Pokemon> {
    const httpOptions = {
      headers : new HttpHeaders({'Content-Type': 'application/json'})
    };
    return this.http.post<Pokemon>('api/pokemons', pokemon, httpOptions).pipe(
      tap((pokemon) => console.table(pokemon)),
      catchError((error) => {
        console.error(error);
        return of();
      })
    );
   }


  deletePokemonById(pokemonId : number) : Observable<Pokemon> {
    return this.http.delete<Pokemon>(`api/pokemons/${pokemonId}`).pipe( // ✅ corrigé ici aussi
      tap((pokemon) => console.table(pokemon)),
      catchError((error) => {
        console.error(error);
        return of();
      })
    );
  }

  getPokemonTypeList(): string[] {
    return [
      'Plante',
      'Feu',
      'Eau',
      'Insecte',
      'Normal',
      'Electrik',
      'Poison',
      'Fée',
      'Vol',
      'Psy'
    ];
  }
}
