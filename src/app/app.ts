import { Component, signal } from '@angular/core';
import { crud } from './crud/crud';




@Component({
  selector: 'app-root',
  imports:  [crud], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})  
export class App {
  protected readonly title = signal('Crud');
    
  

}
