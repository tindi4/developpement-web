import { Component, OnInit } from '@angular/core';
import { Pokemon } from '../pokemon';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AsyncPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { HighlightDirective } from '../../highlight.directive';
import { BorderCardDirective } from '../border-card.directive';
import { PokemonTypeColorPipe } from '../pokemon-type-color.pipe';
import { Router } from '@angular/router';
import { PokemonService } from '../pokemon.service';
import { HttpClientModule } from '@angular/common/http';
import { SearchPokemonComponent } from '../search-pokemon/search-pokemon.component';

@Component({
  selector: 'app-list-pokemon',
  standalone: true,
  imports: [HttpClientModule, RouterLink, AsyncPipe, 
    NgIf, NgFor, HighlightDirective, 
    BorderCardDirective, DatePipe, PokemonTypeColorPipe,
    SearchPokemonComponent
  ],
  templateUrl: './list-pokemon.component.html',
  styles: ``
})
export class ListPokemonComponent implements OnInit {
  pokemonList : Pokemon[];

  constructor(
    private router : Router,
    private pokemonService: PokemonService
  ){}
  
  ngOnInit() {
    this.pokemonService.getPokemonList()
    .subscribe((pokemonList) => this.pokemonList = pokemonList);
  }
  goToPokemon(pokemon: Pokemon){
    this.router.navigate(['/pokemons', pokemon.id]);
  }
}
