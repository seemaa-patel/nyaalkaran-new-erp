import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError } from 'rxjs';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private http: HttpClient) {}
  getEmployeeslistdata(): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/hrms/employees`;
    return this.http.get<any>(url);
  }

  getEmployeeslistdata2(page: number, pageSize: number) {
    const url = `${environment.apiUrl}/api/v1/hrms/employees`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<{ departments: any[]; totalItems: number }>(url, {
      params,
    });
  }
  onInsertforofficeuseonly(formData: FormData): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/employees`;
    return this.http.post<any>(url, formData);
  }

  onInsertAddress(formData: FormData): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/employees`;
    return this.http.post<any>(url, formData);
  }

  onInsertAddressLatest(
    new_join_id: any,
    updatedData: FormData
  ): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${new_join_id}/address`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }

  getLocationdetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/location`;
    return this.http.get<any>(url);
  }

  getLocationDetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpapiUrl}/api/v1/master/location`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  getDepartmenttiondetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/department`;
    return this.http.get<any>(url);
  }
  getDesignationsdetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/designation`;
    return this.http.get<any>(url);
  }

  getDesignationsdetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpapiUrl}/api/v1/master/designation`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('isActive', status);

    return this.http.get<any>(url, { params });
  }

  getRepotingTodetail() {
    const url = `${environment.httpapiUrl}/api/v1/master/reporting-to`;
    return this.http.get<any>(url);
  }
  getAssetdetail() {
    const url = `${environment.apiUrl}/api/v1/asset_types`;
    return this.http.get<any>(url);
  }
  insertdialogLocationdetail(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location`;
    return this.http.post<any>(url, data);
  }
  insertdialogdesignationdetail(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation`;
    return this.http.post<any>(url, data);
  }
  insertdialogdepartmentdetail(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department`;
    return this.http.post<any>(url, data);
  }
  insertdialogreportingtodetail(data: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/master/reporting-to`;
    return this.http.post<any>(url, data);
  }
  insertLocationdetail(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location`;
    return this.http.post<any>(url, data);
  }
  insertAssetdetail(data: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/asset_type`;
    return this.http.post<any>(url, data);
  }

  insertTrainingdetail(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/TrainingForm`;
    return this.http.post<any>(url, data);
  }

  insertExitdetail(formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/exitDetails`;
    return this.http.post<any>(url, formData);
  }

  insertNomineedetail(formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/NominationForm`;
    return this.http.post<any>(url, formData);
  }

  insertTrainingFeedback(data: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/TrainingFeedbackForm`;
    return this.http.post<any>(url, data);
  }

  deletemultiplecheckEmployeedetaillist(
    new_join_ids: number[]
  ): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/hrms/employees/multiple-delete-employees`;
    const options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: new_join_ids, // Pass the attendance IDs in the request body
    };
    return this.http.delete<any>(url, options).pipe(
      catchError((error) => {
        console.error('Delete failed:', error);
        throw error; // Rethrow the error to be caught by the subscriber
      })
    );
  }
  deletesingleEmployeedetaillist(data: any) {
    const url = `${environment.apiUrl}/api/v1/hrms/employees/{newjoinee_id}`;
    return this.http.delete<any>(url);
  }

  viewNewJoineeDetails(uuid: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/employees/get/${uuid}`;
    return this.http.get<any>(url);
  }
  getUpdateId(new_join_id: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/employees/${new_join_id}`;
    return this.http.get<any>(url, new_join_id);
  }
  getNomineeId(empNomineeId: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/NominationForm/${empNomineeId}`;
    return this.http.get<any>(url, empNomineeId);
  }
  updateNewJoineeData(
    new_join_id: any,
    updatedData: FormData
  ): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/employees/${new_join_id}`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }

  getEmployeeById(new_join_id: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/employees/${new_join_id}`;
    return this.http.get<any>(url);
  }

  getNomineesByEmployeeId(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/NominationForm/employeeId/${employeeId}`;
    return this.http.get<any>(url);
  }

  getTrainingsByEmployeeId(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/TrainingForm/${employeeId}`;
    return this.http.get<any>(url);
  }
  getTrainingsByEmployeeIdInAdditionalList(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/TrainingForm/employeeId/${employeeId}`;
    return this.http.get<any>(url);
  }

  getTrainingFeedbacksByEmployeeId(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/TrainingFeedbackForm/employeeId/${employeeId}`;
    return this.http.get<any>(url);
  }
  getTrainingFeedbacksByEmployeeId2(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/TrainingFeedbackForm/${employeeId}`;
    return this.http.get<any>(url);
  }

  getExitDetailsByEmployeeId(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/ExitDetailsForm/employeeId/${employeeId}`;
    return this.http.get<any>(url);
  }
  getExitDetailsByEmployeeId2(employeeId: any): Observable<any> {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/ExitDetailsForm/${employeeId}`;
    return this.http.get<any>(url);
  }

  getAppointment(employeeId: any): Observable<Blob> {
    const url = `${environment.apiUrl}/api/v1/hrms/employees/report/appointment-letter/${employeeId}`;
    return this.http.get(url, { responseType: 'blob' });
  }

  deletesingleNomineelist(empNomineeId: any) {
    const url = `${environment.apiUrl}/api/v1/additionalDetails/NominationForm/${empNomineeId}`;
    return this.http.delete<any>(url);
  }

  updateDepartmentData(departmentId: any, updatedData: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/${departmentId}`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }

  getDepartmenttiondetail2(page: number, pageSize: number, status: any) {
    const url = `${environment.httpapiUrl}/api/v1/master/department`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('isActive', status);

    return this.http.get<{ departments: any[]; totalItems: number }>(url, {
      params,
    });
  }

  getDashboarddata(): Observable<any> {
    const url = `${environment.httminesaprurl}/api/dashboard/total-shift-wised-mining`;
    return this.http.get<any>(url);
  }

  getTotalEmployeeCount(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/dashboard/hrms-dashboard-count`;
    return this.http.get<any>(url);
  }

  getEmployeeBirthDay(month: any): Observable<any> {
    const url =
      `${environment.httpapiUrl}/api/v1/hrms/dashboard/birthdays/` + month;
    return this.http.get<any>(url);
  }

  getGenderCount(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/dashboard/gender-wised-counts`;
    return this.http.get<any>(url);
  }

  getMonthWiseData(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/dashboard/month-wised-counts`;
    return this.http.get<any>(url);
  }

  getCityWiseData(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/hrms/dashboard/city-wised-counts`;
    return this.http.get<any>(url);
  }

  getTotalAttendanceCount(): Observable<any> {
    const url = `${environment.attendUrl}/attendance-system/api/dashboard/attendance-counts`;
    return this.http.get<any>(url);
  }

  getAttendanceData(): Observable<any> {
    const url = `${environment.attendUrl}/attendance-system/api/dashboard/last-week-counts`;
    return this.http.get<any>(url);
  }

  getMeanHoursData(): Observable<any> {
    const url = `${environment.attendUrl}/attendance-system/api/dashboard/mean-hours-current-month`;
    return this.http.get<any>(url);
  }

  completeTask(id: any): Observable<any> {
    const url = `${environment.httpcourl}/api/v1/bpmn-engine/complete-task-stage?camundaTaskId=${id.camundaTaskId}`;
    return this.http.post<any>(url, {}); // Send an empty body if API does not expect one
  }
  getFilterColumns(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/department/search-metadata`;
    return this.http.get<any>(url);
  }
  getFilterColumnsForLocation(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/location/search-metadata`;
    return this.http.get<any>(url);
  }
  getFilterColumnsForDesignation(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/master/designation/search-metadata`;
    return this.http.get<any>(url);
  }
  getFilterColumnsForEmployee(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/search-metadata`;
    return this.http.get<any>(url);
  }

  filterEmployees(payload: any): Observable<any[]> {
    const url = `${environment.httpapiUrl}/api/v1/employees/filter`;
    return this.http.post<any[]>(url, payload);
  }

  // getEmployeeslistdataByStatus(Active: any): Observable<any> {
  //   const url = `${environment.apiUrl}/api/v1/employees`;
  //   return this.http.get<any>(url);
  // }

  getEmployeeslistdataByStatus(page: number, pageSize: number) {
    const url = `${environment.httpapiUrl}/api/v1/employees`;
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString());

    return this.http.get<any>(url, {
      params,
    });
  }

  onInsertBankDetails(id: any, formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${id}/bank-details`;
    return this.http.put<any>(url, formData);
  }

  onInsertEducationDetails(id: any, formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${id}/educations`;
    return this.http.put<any>(url, formData);
  }
  onInsertSignatureDocuments(id: any, formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${id}/declaration`;
    return this.http.put<any>(url, formData);
  }
  onInsertPreviousOrganizationDetails(
    id: any,
    formData: FormData
  ): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${id}/previous-organization`;
    return this.http.put<any>(url, formData);
  }
  onInsertPersonalDocuments(id: any, formData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/${id}/documents`;
    return this.http.put<any>(url, formData);
  }
  getNewJoinerEmployeeId(): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/employees/nextId`;
    return this.http.get<any>(url);
  }
  updateNomineeData(empNomineeId: any, updatedData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/NominationForm/${empNomineeId}`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }
  updateExitDetailData(empExitId: any, updatedData: FormData): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/ExitDetailsForm/${empExitId}`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }
  updateTrainingFeedbackData(
    trainingFeedbackId: any,
    updatedData: any
  ): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/TrainingFeedbackForm/${trainingFeedbackId}`;

    // Ensure Content-Type is set to application/json
    // const httpOptions = {
    //   headers: new HttpHeaders({
    //     'Content-Type': 'application/json',
    //   }),
    // };

    return this.http.put<any>(url, updatedData);
  }
  updateTrainingData(trainingId: any, updatedData: any): Observable<any> {
    const url = `${environment.httpapiUrl}/api/v1/additionalDetails/TrainingForm/${trainingId}`;

    // Ensure Content-Type is set to application/json
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    };

    return this.http.put<any>(url, updatedData, httpOptions);
  }
}
