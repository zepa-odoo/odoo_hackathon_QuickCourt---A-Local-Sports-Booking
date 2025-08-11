import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { VenuesPageComponent } from './venues-page/venues-page.component';
import { VenueDetailsComponent } from './venue-details/venue-details.component';

const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'venues', component: VenuesPageComponent },
  { path: 'venues/:id', component: VenueDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }