import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from 'src/app/environment';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  constructor(private http: HttpClient) {}
  deletesinglelocationlist(locationId: number): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/${locationId}`;
    return this.http.delete<any>(url);
  }
  getlocationView(locationId: number, format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/location/view/${locationId}?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  getLocationdetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/location`;
    return this.http.get<any>(url);
  }

  updateStatus(locationId: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/${locationId}/status`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }
  exportLocation(format: 'json' | 'pdf' | 'xlsx') {
    const url = `${environment.httpapiUrl}/api/v1/master/location/export?format=${format}`;

    // JSON → normal API call
    if (format === 'json') {
      return this.http.get<any>(url);
    }

    // PDF / Excel → file open
    return this.http.get(url, {
      responseType: 'blob', // 🔥 REQUIRED
    });
  }
  deletemultiplecheckLocationlist(locationId: number[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/multiple`;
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
  deletesingleLocationlist(locationId: number): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/${locationId}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/Location/{location_id}`;
    return this.http.put<any>(url, updatedData);
  }

  getLocationDetails(id: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/` + id;
    return this.http.get<any>(url);
  }

  updateLocationdetail(id: any, data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/` + id;
    return this.http.put<any>(url, data);
  }
    filterLocation(payload: any): Observable<any[]> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/filter`;
    return this.http.post<any[]>(url, payload);
  }
}
