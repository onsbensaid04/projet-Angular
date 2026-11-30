import { Component } from '@angular/core';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute } from '@angular/router';
import {DatePipe} from '@angular/common';

@Component({
  imports: [
    DatePipe
  ],
  selector: 'app-detail-conference',
  styleUrl: './detail-conference.css',
  templateUrl: './detail-conference.html',
})
export class DetailConference {

  conference: Conference | undefined;

  constructor(
    private ConferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    console.log(this.currentRoute.snapshot.params['id']);

    this.conference = this.ConferenceService.list.find(
      (conference: Conference) => conference.id == this.currentRoute.snapshot.params['id']
    );

    console.log(this.conference);
  }
}
