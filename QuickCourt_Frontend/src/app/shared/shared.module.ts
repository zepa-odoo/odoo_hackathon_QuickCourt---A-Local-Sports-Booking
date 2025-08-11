import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { LottieModule } from 'ngx-lottie';

import { LoaderComponent } from './loader/loader.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { VenueCardComponent } from './venue-card/venue-card.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { StarRatingComponent } from './star-rating/star-rating.component';
import { ModalComponent } from './modal/modal.component';
import { ChartComponent } from './chart/chart.component';
import { ChatbotWidgetComponent } from './chatbot-widget/chatbot-widget.component';
import { LottieAnimationComponent } from './lottie-animation/lottie-animation.component';

@NgModule({
  declarations: [
    LoaderComponent,
    NavbarComponent,
    FooterComponent,
    VenueCardComponent,
    SearchBarComponent,
    StarRatingComponent,
    ModalComponent,
    ChartComponent,
    ChatbotWidgetComponent,
    LottieAnimationComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NgChartsModule,
    LottieModule
  ],
  exports: [
    LoaderComponent,
    NavbarComponent,
    FooterComponent,
    VenueCardComponent,
    SearchBarComponent,
    StarRatingComponent,
    ModalComponent,
    ChartComponent,
    ChatbotWidgetComponent,
    LottieAnimationComponent,
    FormsModule
  ]
})
export class SharedModule { }