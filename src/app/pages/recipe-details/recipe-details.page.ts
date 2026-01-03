import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { SpoonacularService } from '../../services/spoonacular.service';

@Component({
  selector: 'app-recipe-details',
  standalone: true,
  templateUrl: './recipe-details.page.html',
  styleUrls: ['./recipe-details.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule],
})
export class RecipeDetailsPage implements OnInit {
  recipeId: number | null = null;
  recipe: any = null;

  constructor(
    private route: ActivatedRoute,
    private spoonacularService: SpoonacularService
  ) {}

  ngOnInit() {
    // Grab the recipe ID from the URL
    this.route.queryParams.subscribe(params => {
      this.recipeId = +params['id'] || null;
      if (this.recipeId) {
        this.loadRecipeDetails(this.recipeId);
      }
    });
  }

  // Use the service to fetch full recipe info
  async loadRecipeDetails(id: number) {
    try {
      this.recipe = await this.spoonacularService.getRecipeDetails(id);
    } catch (err) {
      console.error('Failed to load recipe:', err);
    }
  }
}
