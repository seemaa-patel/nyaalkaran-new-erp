import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from 'src/app/environment';

@Injectable({
  providedIn: 'root',
})
export class CustomerdetailsService {
  constructor(private http: HttpClient) {}

  insertCustomerDetailsdetail(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers`;
    return this.http.post<any>(url, data);
  }

  getCustomerDetailsdetail() {
    const url = `${environment.httpcrm}/api/v1/customers`;
    return this.http.get<any>(url);
  }

  updateStatus(customerId: number, isActive: boolean): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/${customerId}`; // Replace with your API endpoint
    return this.http.post(url, { isActive });
  }

  getCustomerDetailsdetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpcrm}/api/v1/customers`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  deletemultiplecheckCustomerDetailslist(
    customerIds: number[]
  ): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/bulk-delete`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: customerIds, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  deletesingleCustomerDetailslist(data: any) {
    const url = `${environment.httpcrm}/api/v1/customers/{id}`;
    return this.http.delete<any>(url);
  }

  saveData(updatedData: any[]): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/{id}`;
    return this.http.put<any>(url, updatedData);
  }

  viewCustomerDetails(uuid: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/${uuid}`;
    return this.http.get<any>(url);
  }

  getUpdateId(customerId: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/${customerId}`;
    return this.http.get<any>(url, customerId);
  }

  updateCustomerDetailsData(
    customerId: any,
    updatedData: any
  ): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/customers/${customerId}`;

    // Ensure Content-Type is set to application/json
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    };

    return this.http.put<any>(url, updatedData, httpOptions);
  }

  getExcelSheet(): Observable<Blob> {
    const url = `${environment.httpcrm}/api/v1/buyer-address/sheet-template`;
    return this.http.get(url, { responseType: 'blob' });
  }

  uploadExcelSheet(data: any): Observable<any> {
    const url = `${environment.httpcrm}/api/v1/buyer-address/mass-import`;
    return this.http.post<any>(url, data);
  }
}
