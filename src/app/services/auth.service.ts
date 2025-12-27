import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import jwtDecode from 'jwt-decode';
import { KeycloakService } from 'keycloak-angular';
import { environment } from '../environment';
import { ExtractService } from './extract.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private keycloakService: KeycloakService,
    private router: Router, // Inject Router
    private location: Location,
    private extractService: ExtractService,
    private http: HttpClient
  ) {}

  token: any = '';
  userData: any = [];
  userRolesData: any[] = [];
  appName: any = '';
  userRole: any[] = [];
  async initKeycloak(): Promise<boolean> {
    if (typeof window !== 'undefined') {
      // This ensures Keycloak is only initialized client-side (browser)
      try {
        const isAuthenticated = await this.keycloakService.init({
          config: {
            url: 'http://192.168.5.126:8081',
            // url: 'https://nyaalkaran.in:4199',
            realm: 'ERPSystem',
            clientId: 'api-gateway-new-template',
          },
          initOptions: {
            onLoad: 'login-required',
            checkLoginIframe: false,
          },
          enableBearerInterceptor: true,
          bearerPrefix: 'Bearer',
        });

        if (isAuthenticated) {
          // current working
          localStorage.clear(); // Clear local storage before login
          if (!localStorage.getItem('keycloakToken')) {
            // //'get token');
            this.router.navigate(['/dashboard']); // Modify this as per your route
          } else {
            // //this.location.path());
            this.router.navigate([this.location.path()]);
          }
          const token = await this.keycloakService.getToken();
          localStorage.setItem('keycloakToken', token || '');
          localStorage.getItem('keycloakToken')
            ? (this.token = localStorage.getItem('keycloakToken'))
            : '';
          const demo = jwtDecode(this.token);
          this.userDetailsSet(demo);
          this.extractService
            .passUserToken({ accessToken: token })
            .subscribe((response: any) => {
              localStorage.setItem('email', response.email);
              localStorage.setItem('name', response.name);
              localStorage.setItem('userId', response.userId);
              localStorage.setItem(
                'roles',
                JSON.stringify(response.applications)
              );
              this.userRolesData = response.applications;
              const hasHRMS = response.applications.some(
                (app: { appname: string }) => app.appname === 'HRMS'
              );
              console.log('hasHRMShasHRMShasHRMShasHRMShasHRMS', hasHRMS);
              // Store flag in localStorage
              if (hasHRMS == true) {
                //hasHRMS);
                localStorage.setItem('isHR', 'Yeshrms');
              } else {
                localStorage.setItem('isHR', 'Nohrms');
              }
              this.getData();
              console.log('userResponse', this.userRolesData);
              this.getLoggedInUserDetails(
                localStorage.getItem('userId')
              ).subscribe((response: any) => {
                localStorage.setItem(
                  'userPhoto',
                  response.attributes?.profilePhotoUrl[0] || ''
                );
                // Get and sanitize userName from localStorage
              });
            });
        }

        return isAuthenticated;
      } catch (error) {
        console.error('Keycloak initialization failed', error);
        return false;
      }
    }
    return false;
  }

  userDetailsSet(data: any) {
    this.userData = data;
    console.log('service userData', this.userData);
  }

  getData(): any[] {
    return this.userRolesData;
  }

  logout(): void {
    this.clearToken();
    this.keycloakService.logout();
    this.router.navigate(['/login']);
  }

  clearToken(): void {
    localStorage.removeItem('keycloakToken');
  }
  getLoggedInUserDetails(id: any) {
    const url = `${environment.httpuserDetails}` + id;
    return this.http.get<any>(url);
  }
}
