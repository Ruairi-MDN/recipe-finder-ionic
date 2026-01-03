import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

import { SpoonacularService } from '../../services/spoonacular.service';
import { FavouritesService } from '../../services/favourites.service';
import { SettingsService } from '../../services/settings.service';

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

  // Favourite state for the button
  isFavourite = false;

  // Measurement unit (metric or us)
  unit: 'metric' | 'us' = 'metric';

  constructor(
    private route: ActivatedRoute,
    private spoonacularService: SpoonacularService,
    private favouritesService: FavouritesService,
    private settingsService: SettingsService
  ) {}

  ngOnInit() {
    // Read the recipe ID from the URL query parameters
    this.route.queryParams.subscribe(params => {
      this.recipeId = +params['id'] || null;

      if (this.recipeId) {
        this.loadRecipeDetails(this.recipeId);
      }
    });
  }

  // Fetch full recipe info and apply settings
  async loadRecipeDetails(id: number) {
    try {
      this.recipe = await this.spoonacularService.getRecipeDetails(id);

      // Load saved unit preference (metric / us)
      this.unit = this.settingsService.getUnit();

      // Check if recipe is already a favourite
      this.isFavourite = this.favouritesService.isFavourite(this.recipe.id);
    } catch (err) {
      console.error('Failed to load recipe:', err);
    }
  }

  // Add or remove recipe from favourites
  toggleFavourite() {
    if (this.isFavourite) {
      this.favouritesService.removeFavourite(this.recipe.id);
    } else {
      this.favouritesService.addFavourite(this.recipe);
    }

    this.isFavourite = !this.isFavourite;
  }
}
