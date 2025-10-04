import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterLinkWithHref, RouterOutlet } from '@angular/router';
  
@Component({
    selector: 'page-404',
    standalone: true,
    imports: [CommonModule, RouterOutlet,RouterLink, RouterLinkActive, RouterLinkWithHref],
    template: `
    <div class='center'>
    <img style="max-width : 300px" src="https://support.heberjahiz.com/hc/article_attachments/21013105397138"/>
      <h2>Hey, La page que vous essayez d'accéder n'existe pas !</h2>
      <a routerLink="/pokemons" routerLinkActive="active" class="waves-effect waves-teal btn-flat">
        Retourner à l' accueil
      </a>
    </div>
  `
})
export class PageNotFoundComponent { }