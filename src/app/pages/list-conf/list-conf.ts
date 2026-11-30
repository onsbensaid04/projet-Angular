
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Conference } from '../../models/conference';
import { ConferenceCard } from '../../sharedComponent/conference-card/conference-card';
import {ConferenceService} from '../../services/conference-service';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, CommonModule, ConferenceCard],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {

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
