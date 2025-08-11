import { Component, Input } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'app-lottie-animation',
  templateUrl: './lottie-animation.component.html',
  styleUrls: ['./lottie-animation.component.css']
})
export class LottieAnimationComponent {
  @Input() options: AnimationOptions = { path: '' };
  @Input() width: string = '200px';
  @Input() height: string = '200px';
}