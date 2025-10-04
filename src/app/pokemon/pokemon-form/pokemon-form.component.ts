import { CUSTOM_ELEMENTS_SCHEMA, Component, Input, NgModule, OnInit } from '@angular/core';
import { PokemonService } from '../pokemon.service';
import { Pokemon } from '../pokemon';
import { PokemonTypeColorPipe } from '../pokemon-type-color.pipe';
import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { FormsModule, NgModel } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoaderComponent } from '../loader/loader.component';




@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [HttpClientModule, RouterOutlet, DatePipe,
     NgFor, NgIf, FormsModule, PokemonTypeColorPipe, LoaderComponent,
  ],
  templateUrl: './pokemon-form.component.html',
  styleUrls: ['./pokemon-form.component.css'],

})
export class PokemonFormComponent implements OnInit{

  @Input() pokemon: Pokemon;
  types: string [];
  isAddForm : boolean;

  constructor(
    private pokemonService: PokemonService,
    private router : Router) { }

  ngOnInit() {
    this.types = this.pokemonService.getPokemonTypeList(); 
    this.isAddForm = this.router.url.includes('add');
  }

  hasType(type: string): boolean{
    return this.pokemon.types.includes(type);
  }

  selectType($event: Event, type: string){
    const isChecked :boolean = ($event.target as HTMLInputElement).checked;
    
    if(isChecked){
      this.pokemon.types.push(type);
    }else{
      const index = this.pokemon.types.indexOf(type);
      this.pokemon.types.splice(index, 1);
    }
  }

  isTypesValid(type : string) : boolean {

      if(this.pokemon.types.length == 1 && this.hasType(type)){
        return false;
      }

      if(this.pokemon.types.length > 2 && !this.hasType(type)){
        return false;
      }

     
    return true;
  }

  onSubmit(){
    if(this.isAddForm){
      this.pokemonService.addPokemon(this.pokemon)
        .subscribe((pokemon)=> this.router.navigate(['/pokemons', pokemon?.id]))
    } else {
      this.pokemonService.updatePokemon(this.pokemon)
        .subscribe(()=> this.router.navigate(['/pokemons', this.pokemon.id]))
    }
    
  }
}
