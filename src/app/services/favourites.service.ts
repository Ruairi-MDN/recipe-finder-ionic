import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavouritesService {

  private storageKey = 'favouriteRecipes';

  // Get all favourite recipes from localStorage
  getFavourites(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  // Check if a recipe is already a favourite
  isFavourite(id: number): boolean {
    const favourites = this.getFavourites();
    return favourites.some(recipe => recipe.id === id);
  }

  // Add a recipe to favourites
  addFavourite(recipe: any) {
    const favourites = this.getFavourites();
    favourites.push({
      id: recipe.id,
      title: recipe.title,
      image: recipe.image
    });
    localStorage.setItem(this.storageKey, JSON.stringify(favourites));
  }

  // Remove a recipe from favourites
  removeFavourite(id: number) {
    const favourites = this.getFavourites().filter(recipe => recipe.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(favourites));
  }
}
