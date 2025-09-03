import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './Features/Public/landing/landing.component';
import { AuthentificationComponent } from './Features/Auth/authentification/authentification.component';
import { IdentificationComponent } from './Features/Auth/identification/identification.component';
import { HomeComponent } from './Features/Public/home/home.component';
import { ParametrageComponent } from './Features/Private/parametrage/parametrage.component';
import { AgenceComponent } from './Features/Private/agence/agence.component';
import { ServicesComponent } from './Features/Private/services/services.component';


const routes: Routes = [
  {path:'',component:LandingComponent,children:[
    {path:'',component:HomeComponent},
    {path:'auth',component:AuthentificationComponent},
    {path:'identification',component:IdentificationComponent},
    {path:'parametrage', component:ParametrageComponent},
    {path:'agence', component:AgenceComponent},
    {path:'services', component:ServicesComponent},

  ]},
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
