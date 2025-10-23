import { Component } from '@angular/core';
import  { Crudspring } from '../../services/crudspring';
import { Forms } from "../forms/forms";
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { GenderPipe } from "../../pipes/gender-pipe";
@Component({
  selector: 'app-crud-operations',
  imports: [Forms, FontAwesomeModule, GenderPipe],
  templateUrl: './crud-operations.html',
  styleUrl: './crud-operations.css',
})
export class CrudOperations {

  employees:any;
  editEmployees:any;

  addemployee:boolean=false;

  faEdit=faEdit;
  faTrash=faTrash;
  constructor(private crud: Crudspring) {}
  ngOnInit() {
    this.crud.getEmployees().subscribe((data) => {
      this.employees = data;
      console.log(this.employees);
    });
  }
  addEmployee(){
    this.addemployee=true;
    this.editEmployees={
      empName:null,
      salary:null,
      gender:null
    }
  }

  deleteEmployee(id:any){
    this.crud.deleteEmployee(id).subscribe(data=>{
      this.employees=data;
    })
  }
  
  added($event: any) {
    this.employees = $event;
    this.addemployee=false;
  }
  editEmployee(empId:any){
    this.editEmployees=this.employees.find((emp:any)=>{
      if(emp.empId==empId){
        return emp;
      }
    })
    this.addemployee=true;
    console.log(this.editEmployees);

  }

}
