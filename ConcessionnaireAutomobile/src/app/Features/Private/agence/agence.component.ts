import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-agence',
  templateUrl: './agence.component.html',
  styleUrls: ['./agence.component.css']
})
export class AgenceComponent implements OnInit {
  
  gouvernerat: string ='1';
  ngOnInit() {
    const map = L.map('map').setView([33.8869, 9.5375], 7); // Set the latitude and longitude for Tunisia and the desired zoom level

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);
    const agencyPlaces = [
      { lat: 36.8065, lon: 10.1815, name: 'Agency 1' },
      { lat: 35.6895, lon: 10.0921, name: 'Agency 2' },
      // Add more agency places with their coordinates and names
    ];
  
    agencyPlaces.forEach((place) => {
      const marker = L.marker([place.lat, place.lon]).addTo(map);
      marker.bindPopup(place.name);
    });
  }
  
}
