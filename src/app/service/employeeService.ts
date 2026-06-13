import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Employee } from '../model/employee';

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn : 'root'
})

export class EmployeeService {    

    private baseUrl = 'http://localhost:8080/api/v1'

    constructor(private httpClient : HttpClient){}

    getEmployeeList() : Observable<Employee[]>{
        return this.httpClient.get<Employee[]>(`${this.baseUrl}/getEmployees`)
    }
}
