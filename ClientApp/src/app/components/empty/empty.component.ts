/*
 * Copyright (c) 2019-2020 DigitalKhatt
 * SPDX-License-Identifier: MIT
 * See LICENSE in the repository root for the full license text.
 */

import { Component, AfterViewInit, OnInit, HostListener, Input, ViewChild, ElementRef } from '@angular/core';
import { QuranService } from '../../services/quranservice/quranservice.service';
import { QuranShaper } from '../../services/quranservice/quran_shaper';
import { Title } from '@angular/platform-browser';



@Component({
    selector: 'quran-empty',
    templateUrl: './empty.component.html',
    styleUrls: ['./empty.component.scss']
})
export class EmptyComponent implements OnInit, AfterViewInit {
  quranShaper: QuranShaper;
  constructor(
    private quranService: QuranService, private titleService: Title
  ) {
    this.titleService.setTitle("DigitalKhatt Mushaf");
  }

  ngOnInit() {

  }

  ngAfterViewInit() {
  }

}
