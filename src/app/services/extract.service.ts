import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExtractService {

  constructor(private http: HttpClient) { }

    passUserToken(data: any): Observable<any> {
    const url = `http://192.168.5.126:4195/control-panel/api/user-roles/extract`;
    // const url = `https://nyaalkaran.in:8443/control-panel/api/user-roles/extract`;
    return this.http.post<any>(url, data);
  }
}
