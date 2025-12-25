import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class DesignationService {
  constructor(private http: HttpClient) {}
  getdesignationView(designationId: number, format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/view/${designationId}?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  exportDesignation(format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/export?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  getDesignationsdetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/Designation`;
    return this.http.get<any>(url);
  }

  updateStatus(designationId: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/${designationId}/status`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }

  deletemultiplecheckDesignationlist(
    designationIds: number[]
  ): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/multiple`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: designationIds, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  deletesingleDesignationlist(designationId: number): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/${designationId}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/Designation/{Designation_id}`;
    return this.http.put<any>(url, updatedData);
  }

  getDesignationDetails(id: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/` + id;
    return this.http.get<any>(url);
  }

  updateDesignationdetail(id: any, data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/` + id;
    return this.http.put<any>(url, data);
  }
    filterDesignations(payload: any): Observable<any[]> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/filter`;
    return this.http.post<any[]>(url, payload);
  }
}
