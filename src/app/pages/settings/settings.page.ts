import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  templateUrl: './settings.page.html',
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class SettingsPage implements OnInit {

  unit: 'metric' | 'us' = 'metric';

  constructor(private settingsService: SettingsService) {}

  ngOnInit() {
    this.unit = this.settingsService.getUnit();
  }

  onUnitChange(event: any) {
    this.unit = event.detail.value;
    this.settingsService.setUnit(this.unit);
  }
}
