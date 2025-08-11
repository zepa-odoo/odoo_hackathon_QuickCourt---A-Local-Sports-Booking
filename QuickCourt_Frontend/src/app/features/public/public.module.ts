import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PublicRoutingModule } from './public-routing.module';
import { SharedModule } from '../../shared/shared.module';

import { HomePageComponent } from './home-page/home-page.component';
import { VenuesPageComponent } from './venues-page/venues-page.component';
import { VenueDetailsComponent } from './venue-details/venue-details.component';

@NgModule({
  declarations: [
    HomePageComponent,
    VenuesPageComponent,
    VenueDetailsComponent
  ],
  imports: [
    CommonModule,
    PublicRoutingModule,
    SharedModule 
  ]
})
export class PublicModule { }