import { CommonModule } from '@angular/common';
import { Component, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import  { Crudspring } from '../../services/crudspring';

@Component({
  selector: 'app-forms',
  imports: [FormsModule,CommonModule],
  templateUrl: './forms.html',
  styleUrl: './forms.css',
  inputs: ['editedEmployee'],
  outputs: ['endEvent']
})
export class Forms {


employees:any={
  empName:null,
  salary:null,
  gender:null
}

editor:boolean=false;
ngOnChanges() {

  console.log(this.editedEmployee);

  if(this.editedEmployee.empName!=null){

    this.editor=true;
    this.employees={
      empId:this.editedEmployee.empId,
      empName:this.editedEmployee.empName,
      salary:this.editedEmployee.salary,
      gender:this.editedEmployee.gender
    }
    console.log(this.employees);
  }
}
endEvent=new EventEmitter();
editedEmployee: any;
constructor(private crud: Crudspring) { }
saveEmployee(employee:any){

  if(this.editor){
    this.crud.updateEmployee(this.employees.empId,employee).subscribe(data=>{
      this.employees=data;
      this.endEvent.emit(this.employees);
    })
    this.editor=false;
  }
  else{
    this.crud.saveEmployee(employee).subscribe(data=>{
      this.employees=data;
      this.endEvent.emit(this.employees);
    })

  }

}
}
