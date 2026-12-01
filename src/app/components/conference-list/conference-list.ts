import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';

export interface Conference {
  id: number;
  title: string;
  description: string;
  date: string;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {
  searchTerm = '';
  selectedConferenceId: number | null = null;
  selectedConference: Conference | null = null;

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Présentation des nouveautés et bonnes pratiques avec Angular 21.',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 40,
      nbParticipants: 15
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique pour découvrir les Signals Angular.',
      date: '2027-11-30',
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Conférence consacrée au développement web moderne.',
      date: '2027-11-20',
      place: 'Sousse',
      maxParticipants: 20,
      nbParticipants: 20
    }
  ];

  get filteredConferences(): Conference[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.conferences;
    }

    return this.conferences.filter(conference =>
      conference.title.toLowerCase().includes(term)
    );
  }

  getRemainingPlaces(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  getButtonClass(conference: Conference): string {
    const remaining = this.getRemainingPlaces(conference);

    if (remaining === 0) {
      return 'full';
    }

    if (remaining < 10) {
      return 'almost-full';
    }

    return 'available';
  }

  register(conference: Conference): void {
    if (this.getRemainingPlaces(conference) > 0) {
      conference.nbParticipants++;
    }

    this.selectConference(conference);
  }

  registerSelectedConference(): void {
    if (this.selectedConference) {
      this.register(this.selectedConference);
    }
  }

  selectConference(conference: Conference): void {
    this.selectedConferenceId = conference.id;
    this.selectedConference = conference;
  }
}
