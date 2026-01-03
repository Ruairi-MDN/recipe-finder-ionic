import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-recipe-details',
  templateUrl: './recipe-details.page.html',
  styleUrls: ['./recipe-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class RecipeDetailsPage implements OnInit {
  recipeId: number | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Get the recipe ID from the query parameters
    this.route.queryParams.subscribe(params => {
      this.recipeId = params['id'] ? +params['id'] : null;

      // Normally we'd fetch recipe info here using the ID
      console.log('Selected recipe ID:', this.recipeId);
    });
  }
}
