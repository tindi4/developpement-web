import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { Pokemon } from '../pokemon';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { PokemonTypeColorPipe } from '../pokemon-type-color.pipe';
import { PokemonService } from '../pokemon.service';
import { HttpClientModule } from '@angular/common/http';
import { LoaderComponent } from '../loader/loader.component';



@Component({
  selector: 'app-details-pokemon',
  standalone: true,
  imports: [
    HttpClientModule, RouterOutlet, DatePipe, 
    NgFor, NgIf, PokemonTypeColorPipe, LoaderComponent,
          
  ],
  templateUrl: './details-pokemon.component.html',
})
export class DetailsPokemonComponent implements OnInit{

  pokemonList : Pokemon[];
  CurrentPokemon : Pokemon|undefined;

  constructor ( 
    private route : ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService
  ) {}

  ngOnInit(): void {
    const pokemonId : string =  this.route.snapshot.paramMap.get('id') !; //ici j'ai utilisé un "!" pour certifier que ma valeur sera tjrs "string"
    
    if (pokemonId){
      this.pokemonService.getPokemonById(+pokemonId)
        .subscribe((pokemon) => this.CurrentPokemon = pokemon);
    }

  } 

  deletePokemon(pokemon: Pokemon){}

  goBack() {
    this.router.navigate(['/pokemons']);
  }

  goToEditPokemon(pokemon : Pokemon) {
    this.router.navigate(['/edit/pokemons', pokemon.id]);
  }
}
