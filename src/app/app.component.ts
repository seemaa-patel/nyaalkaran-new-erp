import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'nobleui-angular';

    constructor(private router: Router,
  private keycloakService: KeycloakService
  ) {}


  ngOnInit(): void {

        // const loggedIn = this.keycloakService.isLoggedIn();
    // if (loggedIn) {
    //   setInterval(async () => {
    //     const keycloak = this.keycloakService.getKeycloakInstance();
  
    //     try {
    //       const refreshed = await keycloak.updateToken(0); // always try to refresh
    //       if (refreshed) {
    //         console.log("✅ Token refreshed at"+  new Date().toLocaleTimeString());
    //       } else {
    //         console.log("🔄 Token still valid at" +  new Date().toLocaleTimeString());
    //       }
    //     } catch (error) {
    //       console.error("❌ Token refresh failed", error);
    //       await this.keycloakService.logout();
    //     }
  
    //   }, 300000); // every 5 minutes (300,000 ms)
    // }
  }

}
