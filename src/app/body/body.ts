import { Component, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-body',
  imports: [],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body implements OnInit, OnDestroy {
  words: string[] = [
    'top companies',
    'dream careers',
    'great opportunities',
    'bright futures',
    'industry leaders'
  ];

  currentWord: string = this.words[0];
  isVisible: boolean = true;
  private index: number = 0;
  private interval: any;

  constructor(private cdr: ChangeDetectorRef) {}  // ← add this

  ngOnInit(): void {
    this.interval = setInterval(() => {

      this.isVisible = false;
      this.cdr.detectChanges();                    // ← add this

      setTimeout(() => {
        this.index = (this.index + 1) % this.words.length;
        this.currentWord = this.words[this.index];
        this.isVisible = true;
        this.cdr.detectChanges();                  // ← add this
      }, 400);

    }, 2000);
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }
}