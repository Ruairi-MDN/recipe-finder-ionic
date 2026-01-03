import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SpoonacularService } from '../../services/spoonacular.service';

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
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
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
  ingredients = '';
  recipes: any[] = [];

  constructor(private router: Router, private spoonacularService: SpoonacularService) {}

  // Runs when the user clicks "Search"
  async searchRecipes() {
    if (!this.ingredients.trim()) return;

    console.log('Searching for:', this.ingredients);

    // Call the service and update the list with real results
    this.recipes = await this.spoonacularService.searchRecipes(this.ingredients);
  }

  // Navigate to the details page for the selected recipe
  viewDetails(id: number) {
    this.router.navigate(['/recipe-details'], {
      queryParams: { id }
    });
  }
}
