import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private storageKey = 'measurementUnit';

  getUnit(): 'metric' | 'us' {
    const unit = localStorage.getItem(this.storageKey);
    return unit === 'us' ? 'us' : 'metric';
  }

  setUnit(unit: 'metric' | 'us') {
    localStorage.setItem(this.storageKey, unit);
  }
}
