import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  constructor(private http: HttpClient) {}
  getpermissiondetail() {
    const url = `${environment.apiUrl}/api/v1/hourly-permissions`;
    return this.http.get<any>(url);
  }
  deletemultiplecheckpermissionlist(locationId: number[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hourly-permissions/multiple-delete`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: locationId, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  exportPermission(format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/department/export?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  deletesinglepermission(id: number): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hourly-permissions/${id}`;
    return this.http.delete<any>(url);
  }
  getPermissionView(departmentId: number, format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/hourly-permissions/view/${departmentId}?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  updatepermission(id: string, data: FormData): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/hourly-permissions/${id}`;
    return this.http.put<any>(url, data); // Let Angular set headers
  }
  submitPermission(data: FormData): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/hourly-permissions`;
    return this.http.post<any>(url, data); // Let Angular set headers
  }
  getpermissionUpdateId(id: string): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/hourly-permissions/${id}`;
    return this.http.get<any>(url);
  }
}
