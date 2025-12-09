import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header.component';
import{ MenuComponent } from './menu.component';
import{ FooterComponent } from './footer.component';



@Component({
  selector: 'app-root',
   standalone: true,
  imports:[
    HeaderComponent,
    MenuComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'star-bucks';
}
