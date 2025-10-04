import { CUSTOM_ELEMENTS_SCHEMA, Component, OnInit } from '@angular/core';
import { Pokemon } from '../pokemon';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { PokemonService } from '../pokemon.service';
import { NgIf } from '@angular/common';
import { PokemonFormComponent } from '../pokemon-form/pokemon-form.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-edit-pokemon',
  standalone: true,
  imports: [HttpClientModule, NgIf, PokemonFormComponent],
  template: `
  <h2 class="center">Editer {{ pokemon?.name }} <h2>
  <p *ngIf = "pokemon" class = "center">
      <img [src]="pokemon.picture">
  </p>
  <app-pokemon-form *ngIf = "pokemon" [pokemon]="pokemon"></app-pokemon-form>
  `,
  styles: ``,
  schemas: [ 
    CUSTOM_ELEMENTS_SCHEMA 
  ],
})
export class EditPokemonComponent implements OnInit {
 
  pokemon : Pokemon|undefined;

  constructor(
      private route : ActivatedRoute,
      private pokemonService : PokemonService
  ){ }


  ngOnInit() {
    const pokemonId : string|null = this.route.snapshot.paramMap.get('id');
    if (pokemonId) {
      this.pokemonService.getPokemonById(+pokemonId)
        .subscribe((pokemon) => this.pokemon = pokemon);
    } else {
      this.pokemon= undefined;
    }
  }

}
