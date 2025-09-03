import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FullCalendarModule } from '@fullcalendar/angular';
import { HttpClientModule } from '@angular/common/http';




import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './Features/Shared/navbar/navbar.component';
import { FooterComponent } from './Features/Shared/footer/footer.component';
import { LandingComponent } from './Features/Public/landing/landing.component';
import { AuthentificationComponent } from './Features/Auth/authentification/authentification.component';
import { IdentificationComponent } from './Features/Auth/identification/identification.component';
import { HomeComponent } from './Features/Public/home/home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServicesComponent } from './Features/Private/services/services.component';
import { ParametrageComponent } from './Features/Private/parametrage/parametrage.component';
import { AgenceComponent } from './Features/Private/agence/agence.component';
import { HeaderComponent } from './Features/Private/header/header.component';







@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    LandingComponent,
    AuthentificationComponent,
    IdentificationComponent,
    HomeComponent,
    ServicesComponent,
    ParametrageComponent,
    AgenceComponent,
    HeaderComponent,
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    FullCalendarModule,
    HttpClientModule,
    ReactiveFormsModule,
   
    
   
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
