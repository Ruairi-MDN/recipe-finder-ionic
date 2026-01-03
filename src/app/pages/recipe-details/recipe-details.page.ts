import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FavouritesService } from '../../services/favourites.service';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

import { SpoonacularService } from '../../services/spoonacular.service';

@Component({
  selector: 'app-recipe-details',
  standalone: true,
  templateUrl: './recipe-details.page.html',
  styleUrls: ['./recipe-details.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton
  ]
})

export class RecipeDetailsPage implements OnInit {

  // Holds the recipe ID passed from the home page
  recipeId: number | null = null;

  // Stores the full recipe details from the API
  recipe: any = null;
  isFavourite = false;

  constructor(
  private route: ActivatedRoute,
  private spoonacularService: SpoonacularService,
  private favouritesService: FavouritesService
) {}


  ngOnInit() {
    // Read the recipe ID from the URL query parameters
    this.route.queryParams.subscribe(params => {
      this.recipeId = +params['id'] || null;

      // If we have a valid ID, load the recipe details
      if (this.recipeId) {
        this.loadRecipeDetails(this.recipeId);
      }
    });
  }

  // Calls the API service to fetch full recipe information
  async loadRecipeDetails(id: number) {
  try {
    this.recipe = await this.spoonacularService.getRecipeDetails(id);

    // Check if this recipe is already a favourite
    this.isFavourite = this.favouritesService.isFavourite(this.recipe.id);
  } catch (err) {
    console.error('Failed to load recipe:', err);
  }
}

toggleFavourite() {
  if (this.isFavourite) {
    this.favouritesService.removeFavourite(this.recipe.id);
  } else {
    this.favouritesService.addFavourite(this.recipe);
  }

  // Update button state
  this.isFavourite = !this.isFavourite;
}

}
