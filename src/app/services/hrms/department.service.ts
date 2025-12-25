import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  constructor(private http: HttpClient) {}

  getDepartmenttiondetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/department`;
    return this.http.get<any>(url);
  }
  updateStatus(departmentId: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/${departmentId}/status`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }
  // department.service.ts
  exportDepartment(format: 'json' | 'pdf' | 'xlsx') {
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

  deletemultiplecheckDepartmentlist(departmentIds: number[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/multiple`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: departmentIds, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  deletesingleDepartmentlist(departmentId: number): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/${departmentId}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/{Department_id}`;
    return this.http.put<any>(url, updatedData);
  }

  getDepartmentDetails(id: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/` + id;
    return this.http.get<any>(url);
  }

  updateDepartmentdetail(id: any, data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/` + id;
    return this.http.put<any>(url, data);
  }

  getDepartmenttiondetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpapiUrl}/api/v1/master/department`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('isActive', status);

    return this.http.get<{ departments: any[]; totalItems: number }>(url, {
      params,
    });
  }
   getDepartmentView(departmentId: number, format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/department/view/${departmentId}?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }


  filterDepartments(payload: any): Observable<any[]> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/filter`;
    return this.http.post<any[]>(url, payload);
  }
}
