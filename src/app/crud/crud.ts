import { Component } from '@angular/core';
import { Crud } from "../Crud";
import { CommonModule } from '@angular/common';
import { CrudItem } from './crud-item/crud-item';



;
@Component({
  selector: 'app-crud',
  imports: [CommonModule,CrudItem],
  templateUrl: './crud.html',
  styleUrl: './crud.css'
})
export class crud {
  
 cruds!: Crud[];

 constructor (){
  this.cruds=[
    {
        sno:1,
      title: "this is title",
      desc: "Description",
      active: true
    

    },
    {
       sno:2,
      title: "this is title",
      desc: "Description",
      active: true

    },{
     sno:3,
      title: "this is title",
      desc: "Description",
      active: true
    }
  ]
 }
ngOnInit():void{}

deleteCrud(crud: Crud){
  console.log(crud);
  const index = this.cruds.indexOf(crud);
  this.cruds.splice(index,1)
}
addCrud(crud: Crud){
  console.log(crud);
  this.cruds.push(crud);
}

}

 

