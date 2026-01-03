import { Injectable } from '@angular/core';

// Basic Spoonacular API service using fetch
@Injectable({
  providedIn: 'root'
})
export class SpoonacularService {

  private apiKey = '503442fe979a4062b5d89fafa90ea6d7';
  private baseUrl = 'https://api.spoonacular.com/recipes';

  // Search recipes based on ingredients entered by the user
  async searchRecipes(ingredients: string): Promise<any[]> {
    const url = `${this.baseUrl}/findByIngredients?ingredients=${encodeURIComponent(
      ingredients
    )}&number=5&apiKey=${this.apiKey}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('Fetch failed:', err);
      return [];
    }
  }

  // Fetch full recipe details using a recipe ID
  async getRecipeDetails(id: number): Promise<any> {
    const url = `${this.baseUrl}/${id}/information?apiKey=${this.apiKey}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('Failed to fetch recipe details:', err);
      return null;
    }
  }
}
