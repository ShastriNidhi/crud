import { Component,EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { Crud } from '../Crud';


@Component({

  //standalone: true,
  selector: 'app-add-crud',
  imports: [FormsModule ],
  templateUrl: './add-crud.html',
 styleUrl: './add-crud.css',
  
})
export class AddCrud {

  title!: string;
  desc!: string;
  @Output() crudAdd: EventEmitter<Crud> = new EventEmitter();

   constructor (){}

  ngOnInit(): void{}

  onSubmit(event: Event){
    event.preventDefault();
    const curd = {
      sno: 8,
      title: this.title,
      desc: this.desc,
      active:true
    }
    this.crudAdd.emit(curd);
    
  }
  
}


