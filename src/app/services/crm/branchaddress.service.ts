import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from 'src/app/environment';

@Injectable({
  providedIn: 'root',
})
export class BranchaddressService {
  constructor(private http: HttpClient) {}

  insertBranchAddressdetail(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address`;
    return this.http.post<any>(url, data);
  }

  getBranchAddressdetail() {
    const url = `${environment.httpcrm}/api/v1/branch-address`;
    return this.http.get<any>(url);
  }

  updateStatus(id: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/${id}`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }

  getBranchAddressdetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpcrm}/api/v1/branch-address`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  deletemultiplecheckBranchAddresslist(ids: number[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/delete-multiple`;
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
  deletesingleBranchAddresslist(data: any) {
    const url = `${environment.httpcrm}/api/v1/branch-address/{id}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/{id}`;
    return this.http.put<any>(url, updatedData);
  }

  viewBranchAddress(uuid: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/${uuid}`;
    return this.http.get<any>(url);
  }

  getUpdateId(id: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/${id}`;
    return this.http.get<any>(url, id);
  }

  updateBranchAddressData(id: any, updatedData: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/${id}`;

    // Ensure Content-Type is set to application/json
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    };

    return this.http.put<any>(url, updatedData, httpOptions);
  }

  getExcelSheet(): Observable<Blob> {
    const url = `${environment.httpcrm}/api/v1/branch-address/sheet-template`;
    return this.http.get(url, { responseType: 'blob' });
  }

  uploadExcelSheet(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/branch-address/mass-import`;
    return this.http.post<any>(url, data);
  }
}
