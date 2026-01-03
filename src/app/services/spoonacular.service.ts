// Basic Spoonacular API service using fetch
export class SpoonacularService {
  private apiKey = '503442fe979a4062b5d89fafa90ea6d7';
  private baseUrl = 'https://api.spoonacular.com/recipes/findByIngredients';

  async searchRecipes(ingredients: string): Promise<any[]> {
    const url = `${this.baseUrl}?ingredients=${encodeURIComponent(ingredients)}&number=5&apiKey=${this.apiKey}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error('Fetch failed:', err);
      return [];
    }
  }
}
