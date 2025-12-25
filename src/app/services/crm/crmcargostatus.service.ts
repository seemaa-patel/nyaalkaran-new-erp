import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from 'src/app/environment';
@Injectable({
  providedIn: 'root',
})
export class CrmcargostatusService {
  constructor(private http: HttpClient) {}

  insertCargoStatusdetail(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status`;
    return this.http.post<any>(url, data);
  }

  getCargoStatusdetail() {
    const url = `${environment.httpcrm}/api/v1/cargo-status`;
    return this.http.get<any>(url);
  }

  updateStatus(id: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/${id}`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }

  getCargoStatusdetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpcrm}/api/v1/cargo-status`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  deletemultiplecheckCargoStatuslist(ids: number[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/delete-multiple`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: ids, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  deletesingleCargoStatuslist(data: any) {
    const url = `${environment.httpcrm}/api/v1/cargo-status/{id}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/{id}`;
    return this.http.put<any>(url, updatedData);
  }

  getCargoStatusDetails(id: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/` + id;
    return this.http.get<any>(url);
  }

  updateCargoStatusNamedetail(id: any, data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/` + id;
    return this.http.put<any>(url, data);
  }

  getExcelSheet(): Observable<Blob> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/sheet-template`;
    return this.http.get(url, { responseType: 'blob' });
  }

  uploadExcelSheet(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/cargo-status/mass-import`;
    return this.http.post<any>(url, data);
  }
}
