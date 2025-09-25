import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Crud } from '../../Crud';
//import { crud } from '../crud';

@Component({
  selector: 'app-crud-item',
  imports: [],
  templateUrl: './crud-item.html',
  styleUrl: './crud-item.css'
})
export class CrudItem {

  @Input()
  Crud!: Crud;
  @Output() crudDelete: EventEmitter<Crud> = new EventEmitter();
  constructor(){}

  ngOnInit(): void {

}
onClick(_cruds: Crud){
  this.crudDelete.emit(_cruds);
  console.log("onClick has been triggered")

}
    
  }

