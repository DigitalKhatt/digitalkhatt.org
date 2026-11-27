/*
 * Copyright (c) 2019-2020 DigitalKhatt
 * SPDX-License-Identifier: MIT
 * See LICENSE in the repository root for the full license text.
 */

import { Component, AfterViewInit, OnInit, ViewChildren, QueryList, ElementRef} from '@angular/core';
import { QuranService } from '../../services/quranservice/quranservice.service';
import { QuranShaper } from '../../services/quranservice/quran_shaper';



@Component({
    selector: 'quran-pages',
    templateUrl: './pages.component.ts.html',
    styleUrls: ['./pages.component.ts.scss'],
    host: { 'class': 'digitalkhatt' }    
})
export class QuranPagesComponent implements OnInit, AfterViewInit {
  

  @ViewChildren('page') pageElements: QueryList<ElementRef>;
 

  constructor(
    private quranService: QuranService,
  ) {
  }

  ngOnInit() {    

  }

  ngAfterViewInit() {
    //let ii = this.pageElements;
  }


  



}
