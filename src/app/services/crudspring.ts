import  { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Crudspring {


  private url = 'http://localhost:8080/employees/';

  constructor(private http:HttpClient) {
  }

  getEmployees(){
    return this.http.get(this.url);
  }

  saveEmployee(employee:any){
   return this.http.post(this.url,employee);
  }

  getEmployee(id:any){
    return this.http.get(this.url+id);
  }

  updateEmployee(id:any,employee:any){
    return this.http.put(this.url+id,employee);
  }

  deleteEmployee(id:any){
    return this.http.delete(this.url+id);
  }

}
