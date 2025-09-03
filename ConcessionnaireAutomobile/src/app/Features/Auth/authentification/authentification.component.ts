import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { VehicleServiceService } from '../../services/vehicle-service.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-authentification',
  templateUrl: './authentification.component.html',
  styleUrls: ['./authentification.component.css']
})

export class AuthentificationComponent implements OnInit {
 


  clientForm!: FormGroup;
  submitted: boolean | undefined;
  constructor(private formBuilder: FormBuilder,private clientService: VehicleServiceService,private route :Router) { }

  
  ngOnInit(): void {
    this.clientForm = this.formBuilder.group({
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      numtel: new FormControl(''),
      email: new FormControl(''),
      TypeImm: new FormControl(''),
      NumImm: new FormControl(''),
      Numchassis: new FormControl(''),
    });
  }
  // get f() {
  //   return this.clientForm.controls;
  // } 
  onSubmit(){
   
    const data = {
      
      firstName: this.clientForm.get('firstName')!.value,
      lastName: this.clientForm.get('lastName')!.value,
      numtel: this.clientForm.get('numtel')!.value,
      email: this.clientForm.get('email')!.value,
      TypeImm: this.clientForm.get('TypeImm')!.value,
      NumImm: this.clientForm.get('NumImm')!.value,
      Numchassis: this.clientForm.get('Numchassis')!.value,
    };
  
    console.log (data)
 
    

    //    this.submitted = true;
    //    if (this.clientForm.invalid) {
    //      return;
    //      // !!! reurn what !
    //    } 
    //   let formdata = new FormData(); 
    //      formdata.append("firstName",this.clientForm.value.firstName); 
    //      formdata.append("lastName",this.clientForm.value.lastName); 
    //      formdata.append("number",this.clientForm.value.number); 
    //      formdata.append("email",this.clientForm.value.email);
    //      formdata.append("typeImm",this.clientForm.value.typeImm); 
    //      formdata.append("registrationNumber1",this.clientForm.value.registrationNumber1); 
    //      formdata.append("registrationNumber2",this.clientForm.value.registrationNumber2); 
    //      formdata.append("registrationNumber3",this.clientForm.value.registrationNumber3); 
    //      formdata.append("chassisNumber",this.clientForm.value.chassisNumber); 
     
    //    // ye5i lfonction eli baaththelk lberah eli  t3abi lform win?  mamchetch ye5i chofet 7aja o5ra 
    //  // chtaaml mela append? 
    //  //to5ou eli f input
    //  //mch s7i7 
    //  // mech haka ne5dmou malek 
    //  //kifech mela ghada wlh 7awelt nbadal w kol bech nal9a 7al
       this.clientService.register(data).subscribe((res :any)=>{ 
           console.log(res) 
          this.route.navigateByUrl('/identification')
       })
    //    //console.log(JSON.stringify(this.form.value, null, 2));
     }
     onReset(): void {
       this.submitted = false;
       this.clientForm.reset();
     }
       
     } 
   
 /* this.clientForm = this.formBuilder.group(
      {
        prénom: ['', Validators.required],
        Nom: ['', Validators.required],
        tel :['', Validators.required],
        email: ['', Validators.required],
        cars: ['', Validators.required],
        numImm :['', Validators.required],
        châssis :['', Validators.required]
      },
    ); */


/*
  getLists(url:String , id:string){
    return this.httpClient.get<ListModel[]>(`${this.API_BASE_URL}/${url}/${id}`); //http://localhost:3000/tasklists
  }
 */
/*
export class VehicleeModel {
  _id:string ="";
  campagneName:string  ='';
  contenu :string ='';
  destination:string[]=[];
  creationDate!: Date ;
  upDateDate!: Date;
  SendDate!:Date;
  State:string='';
  TypeCampaign!:string
  _userid!:string
}
 */
/* 
 API_BASE_URL='http://localhost:3000';
 post(url : String , data:{}){
    return this.httpClient.post<any>(`${this.API_BASE_URL}/${url}` ,data)
//       {

  }
 */

  /*
  
  
  import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {ListModel} from "../Models/list-model";

@Injectable({
  providedIn: 'root'
})
export class ListServiceService {
  API_BASE_URL='http://localhost:3000';
  constructor(private  httpClient : HttpClient) { }
  getLists(url:String , id:string){
    return this.httpClient.get<ListModel[]>(`${this.API_BASE_URL}/${url}/${id}`); //http://localhost:3000/tasklists
  }
  getContactsofList(url:String , id:string , idList:string){
    return this.httpClient.get<[]>(`${this.API_BASE_URL}/${url}/${id}/${idList}`); //http://localhost:3000/tasklists
  }

  post(url : String , data:{}){
    return this.httpClient.post<ListModel>(`${this.API_BASE_URL}/${url}` ,data)
//       {
// listName: list.listName,
//       creationDate: list.creationDate,
//       upDateDate: list.upDateDate
//     });//http://localhost:3000/tasklists
  }
  put(url : String , data:{}){
    return this.httpClient.put<ListModel>(`${this.API_BASE_URL}/${url}` , data);
  }
  patch(url : String , data:Object){
    return this.httpClient.patch<ListModel>(`${this.API_BASE_URL}/${url}` , data);
  }
  deleteList(url : String , listId:string){
    return this.httpClient.delete<ListModel>(`${this.API_BASE_URL}/${url}/${listId}`);
  }
  deleteContactofList(url: String , listId: any, contact:any){
    return this.httpClient.put<ListModel>(`${this.API_BASE_URL}/${url}/${listId}` , contact);
  }
  // deleteTaskList(url : String){
  //   return this.httpClient.delete<TaskListModel>(`${this.API_BASE_URL}/${url}`);
  // }


  getListByid(url : String , listId:string){
    return this.httpClient.get<ListModel>(`${this.API_BASE_URL}/${url}/${listId}`);
  }

  putcontactinList(url : String , listId:string , contactid:string){
    return this.httpClient.put<ListModel>(`${this.API_BASE_URL}/${url}/${listId}/${contactid}`, contactid);
  }
  // deletecontactfromList(url : String , listId:string , contact:string){
  //   return this.httpClient.put<ListModel>(`${this.API_BASE_URL}/${url}/${listId}/${listId}`, contact);
  // }
}
*/
