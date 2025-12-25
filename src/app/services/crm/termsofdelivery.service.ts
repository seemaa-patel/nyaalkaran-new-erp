import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from 'src/app/environment';

@Injectable({
  providedIn: 'root',
})
export class TermsofdeliveryService {
  constructor(private http: HttpClient) {}

  insertTermsOfDeliverydetail(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master`;
    return this.http.post<any>(url, data);
  }

  getTermsOfDeliverydetail() {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master`;
    return this.http.get<any>(url);
  }

  updateStatus(id: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/${id}`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }

  getTermsOfDeliverydetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  deletemultiplecheckTermsOfDeliverylist(ids: number[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/delete-multiple`;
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
  deletesingleTermsOfDeliverylist(data: any) {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/{id}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/{id}`;
    return this.http.put<any>(url, updatedData);
  }

  getTermsOfDeliveryDetails(id: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/` + id;
    return this.http.get<any>(url);
  }

  updateTermsOfDeliveryNamedetail(id: any, data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/` + id;
    return this.http.put<any>(url, data);
  }

  getExcelSheet(): Observable<Blob> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/sheet-template`;
    return this.http.get(url, { responseType: 'blob' });
  }

  uploadExcelSheet(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/terms-of-delivery-master/mass-import`;
    return this.http.post<any>(url, data);
  }
}
