import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Ionic standalone imports
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonList,
  IonThumbnail
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  standalone: true,

  // 👇 THIS is what Angular was complaining about
  imports: [
    CommonModule,      // *ngFor
    FormsModule,       // ngModel
    RouterModule,      // routerLink

    // Ionic UI components used in the HTML
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonList,
    IonThumbnail
  ],

  templateUrl: './home.page.html'
})
export class HomePage {
  // Stores what the user types in the input
  ingredients = '';

  // Temporary placeholder recipes (we will replace these)
  recipes = [
    {
      id: 1,
      title: 'Sample Recipe 1',
      image: 'https://via.placeholder.com/100'
    },
    {
      id: 2,
      title: 'Sample Recipe 2',
      image: 'https://via.placeholder.com/100'
    }
  ];

  constructor(private router: Router) {}

  // Called when Search button is clicked
  searchRecipes() {
    console.log('Search clicked with:', this.ingredients);
  }

  // Navigate to recipe details page
  viewDetails(id: number) {
    this.router.navigate(['/recipe-details'], {
      queryParams: { id }
    });
  }
}
