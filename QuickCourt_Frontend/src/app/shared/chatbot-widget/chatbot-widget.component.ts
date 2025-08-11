import { Component, OnInit } from '@angular/core';
import { ChatbotService } from '../chatbot.service';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chatbot-widget',
  templateUrl: './chatbot-widget.component.html',
  styleUrls: ['./chatbot-widget.component.css']
})
export class ChatbotWidgetComponent implements OnInit {
  isChatOpen = false;
  isLoadingResponse = false;
  messages: Message[] = [];
  userInput = '';

  constructor(private chatbotService: ChatbotService) { }

  ngOnInit(): void {
    this.messages.push({ sender: 'bot', text: 'Hi! How can I assist you with your booking today?' });
  }

  toggleChat(): void {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage(): void {
    if (!this.userInput.trim()) return;

    this.messages.push({ sender: 'user', text: this.userInput });
    this.isLoadingResponse = true;

    this.chatbotService.getResponse(this.userInput).subscribe(botResponse => {
      this.messages.push({ sender: 'bot', text: botResponse });
      this.isLoadingResponse = false;
    });

    this.userInput = '';
  }
}