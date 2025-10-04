/* Chapitre 11 : Effectuer des traitements asynchrones avec RxJS */ 
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, Observable, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { Pokemon } from '../pokemon';
import { NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../pokemon.service';

@Component({
  selector: 'app-search-pokemon',
  standalone: true,
  imports: [NgFor,CommonModule],
  templateUrl: './search-pokemon.component.html',
  styles: ``
})
export class SearchPokemonComponent implements OnInit {
  searchTerms = new Subject<string>();
  pokemons$ : Observable<Pokemon[]>;

constructor(
  private router : Router,
  private pokemonService : PokemonService
  ) { }

ngOnInit(): void {
  this.pokemons$ = this.searchTerms.pipe(
    debounceTime(300),  	// attendre 300ms de pause entre chaque requête
    distinctUntilChanged(), 	// ignorer la recherche en cours si c'est la même que la précédente
    switchMap((term) => this.pokemonService.searchPokemonList(term)), 	// on retourne la liste des résultats correpsondant aux termes de la recherche

  );
}

  search(term : string){
    this.searchTerms.next(term);
  }

  goToDetail(pokemon : Pokemon){
    const link = ['/pokemons', pokemon.id];
    this.router.navigate(link);
  }
}
