import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OidcSecurityService } from 'angular-auth-oidc-client';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  returnUrl: any;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onLoggedin(e: Event) {
    e.preventDefault();
    localStorage.setItem('isLoggedin', 'true');
    if (localStorage.getItem('isLoggedin')) {
      this.router.navigate([this.returnUrl]);
    }
  }

    private readonly oidcSecurityService = inject(OidcSecurityService);


  async login(): Promise<void> {
    this.oidcSecurityService.authorize();
    // try {
    //   const isLoggedIn = await this.authservices.initKeycloak();
    //   if (isLoggedIn) {
    //     this.router.navigate(['/dashboard/admin-dashboard']);
    //   }
    // } catch (error) {
    //   console.error('Keycloak login failed', error);
    // }
  }
}
