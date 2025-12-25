import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { AuthGuard } from './core/guard/auth.guard';
import { LayoutModule } from './views/layout/layout.module';
import { ErrorPageComponent } from './views/pages/error-page/error-page.component';

import { HttpClientModule } from '@angular/common/http';
import { HIGHLIGHT_OPTIONS } from 'ngx-highlightjs';

import { FormsModule } from '@angular/forms';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { AuthService } from './services/auth.service';
import { IconsModule } from './views/pages/icons/icons.module';

function keycloakInitializer(authService: AuthService): () => Promise<boolean> {
  return () => authService.initKeycloak();
}

@NgModule({
  declarations: [AppComponent, ErrorPageComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    LayoutModule,
    HttpClientModule,
    KeycloakAngularModule,
    FormsModule, // ✅ REQUIRED
    IconsModule,
  ],
  providers: [
    KeycloakService, // ✅ REQUIRED

    AuthGuard,
    {
      provide: HIGHLIGHT_OPTIONS,
      useValue: {
        coreLibraryLoader: () => import('highlight.js/lib/core'),
        languages: {
          xml: () => import('highlight.js/lib/languages/xml'),
          typescript: () => import('highlight.js/lib/languages/typescript'),
          scss: () => import('highlight.js/lib/languages/scss'),
        },
      },
    },
    {
      provide: APP_INITIALIZER,
      useFactory: keycloakInitializer,
      multi: true,
      deps: [AuthService],
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
