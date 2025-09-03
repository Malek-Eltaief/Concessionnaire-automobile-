import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {
  selectedForm: number | null = null;

  showForm(formNumber: number) {
    this.selectedForm = formNumber;
  }
  ngOnInit(): void {
  }

}
