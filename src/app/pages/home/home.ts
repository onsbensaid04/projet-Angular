
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Conference } from '../../models/conference';

import { ConferenceCard } from '../../sharedComponent/conference-card/conference-card';
import { UserProfile } from '../../sharedComponent/user-profile/user-profile';
import { FriendsList } from '../../sharedComponent/friends-list/friends-list';
import { Notifications } from '../../sharedComponent/notifications/notifications';
import {ConferenceService} from '../../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    CommonModule,
    ConferenceCard,
    UserProfile,
    FriendsList,
    Notifications
  ],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  list: Conference[] = [];
constructor(private ConferenceService: ConferenceService ) {
}
  searchTitle: string = '';

  ngOnInit() {

    this.list = this.ConferenceService.list;

  }

  participate(conf: Conference) {
    conf.nbrReservation++;
  }

}
