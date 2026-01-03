import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

import { FavouritesService } from '../../services/favourites.service';

@Component({
  selector: 'app-favourites',
  standalone: true,
  templateUrl: './favourites.page.html',
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton
  ]
})
export class FavouritesPage implements OnInit {

  favourites: any[] = [];

  constructor(
    private favouritesService: FavouritesService,
    private router: Router
  ) {}

  ngOnInit() {
    // Load favourites when page opens
    this.favourites = this.favouritesService.getFavourites();
  }

  viewDetails(id: number) {
    this.router.navigate(['/recipe-details'], {
      queryParams: { id }
    });
  }
}
