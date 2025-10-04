import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { DetailsPokemonComponent } from './pokemon/details-pokemon/details-pokemon.component';
import { ListPokemonComponent } from './pokemon/list-pokemon/list-pokemon.component';
import { PokemonFormComponent } from './pokemon/pokemon-form/pokemon-form.component';
import { EditPokemonComponent } from './pokemon/edit-pokemon/edit-pokemon.component';
import { AddPokemonComponent } from './pokemon/add-pokemon/add-pokemon.component';
import { authGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
  
  { path: 'login', 
    component: LoginComponent
  },

  { path: 'pokemons', 
    component: ListPokemonComponent},

  //ici on essaie le lazy-loading
  { path: 'edit/pokemons/:id',
    loadComponent: () => import('./pokemon/edit-pokemon/edit-pokemon.component')
      .then(m =>m.EditPokemonComponent),
     canActivate : [authGuard],
  },

 { path: 'pokemons/add', 
  loadComponent: () => import ('./pokemon/add-pokemon/add-pokemon.component')
    .then(m => m.AddPokemonComponent) 
},

  
  { path: 'pokemons/:id', 
  loadComponent: () => import ('./pokemon/details-pokemon/details-pokemon.component')
    .then(m => m.DetailsPokemonComponent) },
  
  
  { path: '', 
    redirectTo:'login', 
    pathMatch:'full'},

  { path : '**', 
    component : PageNotFoundComponent } 

];

