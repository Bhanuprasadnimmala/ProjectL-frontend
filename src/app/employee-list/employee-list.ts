import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../service/employeeService';
import { NgFor } from '@angular/common';
import { Employee } from '../model/employee';


@Component({
  selector: 'app-employee-list',
  imports: [NgFor],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit{

  employees !: Employee[];

  constructor(private employee : EmployeeService){}

  ngOnInit() : void {
    this.getEmployee();
  }

  private getEmployee(){
    this.employee.getEmployeeList().subscribe(data => { 
      this.employees = data;
      console.log(this.employees)
    }
    );
  }

}
