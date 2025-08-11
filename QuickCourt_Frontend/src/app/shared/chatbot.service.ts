import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {

  constructor() { }

  getResponse(message: string): Observable<string> {
    const lowerCaseMessage = message.toLowerCase();
    let response = "I'm not sure how to help with that. Can you try asking about booking a turf or finding venues?";

    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      response = 'Hello! How can I help you today? You can ask me to find or book a venue.';
    } else if (lowerCaseMessage.includes('book')) {
      response = "Sure, I can help with that. Which sport are you looking to book? For example, 'Book a cricket turf'.";
    } else if (lowerCaseMessage.includes('cricket') || lowerCaseMessage.includes('badminton')) {
      response = "Great! Where would you like to book? Please provide a location.";
    } else if (lowerCaseMessage.includes('gandhinagar')) {
      response = 'Searching for venues in Gandhinagar... One moment.';
    } else if (lowerCaseMessage.includes('thank')) {
      response = 'You\'re welcome!';
    }

    return of(response).pipe(delay(1000));
  }
}