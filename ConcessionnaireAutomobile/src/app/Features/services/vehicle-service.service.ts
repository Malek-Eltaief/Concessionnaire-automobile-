import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class VehicleServiceService {
  post(arg0: string, data: { firstName: any; lastName: any; numtel: any; email: any; TypeImm: any; NumImm: any; Numchassis: any; }) {
    throw new Error('Method not implemented.');
  }

  constructor(private http:HttpClient) { }
  register(auth :any){ 
   return  this.http.post(`${environment.baseurl}/auth/register`,auth)
  }
}
