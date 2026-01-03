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

import { SpoonacularService } from '../../services/spoonacular.service';

// this is the main home page component for the recipe finder app
@Component({
  selector: 'app-home',
  standalone: true,

  // add required modules for ionic, ngModel, routing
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

  // Stores list of recipes returned from the API
  recipes: any[] = [];

  // Create instance of API service
  spoonService = new SpoonacularService();

  constructor(private router: Router) {}

  // Called when Search button is clicked
  async searchRecipes() {
    if (!this.ingredients.trim()) return;
    this.recipes = await this.spoonService.searchRecipes(this.ingredients);
    console.log('Fetched recipes:', this.recipes);
  }

  // Navigate to recipe details page
  viewDetails(id: number) {
    this.router.navigate(['/recipe-details'], {
      queryParams: { id }
    });
  }
}
