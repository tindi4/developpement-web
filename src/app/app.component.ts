import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: 'app.component.html',
  // //template: `
  //   <h1>Liste de pokémons !!!</h1>

  //   <router-outlet />
  // `,
  styles: [],
})
export class AppComponent  {
  
}
