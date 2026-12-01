import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import type { Conference } from '../conference-list/conference-list';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css'
})
export class ConferenceDetails {
  @Input() conference: Conference | null = null;
  @Output() registerRequested = new EventEmitter<void>();

  register(): void {
    this.registerRequested.emit();
  }
}
