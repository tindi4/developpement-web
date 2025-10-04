import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListPokemonComponent } from './list-pokemon/list-pokemon.component';
import { DetailsPokemonComponent } from './details-pokemon/details-pokemon.component';
import { BorderCardDirective } from './border-card.directive';
import { PokemonTypeColorPipe } from './pokemon-type-color.pipe';
import { RouterModule, Routes } from '@angular/router';
import { PokemonFormComponent } from './pokemon-form/pokemon-form.component';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HttpClientBackendService, HttpClientInMemoryWebApiModule, InMemoryDbService } from 'angular-in-memory-web-api';
import { InMemoryDataService } from '../in-memory-data.service';
import { EditPokemonComponent } from './edit-pokemon/edit-pokemon.component';


export const pokemomRoutes: Routes = [
    { path: 'pokemons', 
      component: ListPokemonComponent
    },
    { path: 'pokemons/:id', 
      component: DetailsPokemonComponent
    },
    {
       path :'pokemon/edit', component:EditPokemonComponent
    }
]

@NgModule({
  declarations: [
    ListPokemonComponent,
    DetailsPokemonComponent,
    PokemonFormComponent,
    BorderCardDirective,
    PokemonTypeColorPipe,
  ],
  imports: [
    CommonModule, FormsModule,
    HttpClientModule,HttpClientBackendService,HttpClient,
    HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {dataEncapsulation: false }),
    RouterModule.forChild(pokemomRoutes),
  ],
  exports: [
    PokemonFormComponent,
  ],
  schemas: [ 
    CUSTOM_ELEMENTS_SCHEMA 
  ],
})
export class PokemonModule { }
