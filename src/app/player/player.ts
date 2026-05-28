import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player',
  imports: [CommonModule],
  templateUrl: './player.html',
  styleUrl: './player.scss',
})
export class Player {

  constructor(private cdr: ChangeDetectorRef) {}

  @ViewChild('audio')
  audio!: ElementRef<HTMLAudioElement>;

  currentState = 'STOPPED';

  currentIndex = 0;

  currentTime = 0;

  duration = 0;

  transitionActive = false;

  history: string[] = [];

  songs = [
    {
      title: 'A Wolf at the door',
      artist: 'Radiohead',
      cover: 'radiohead.png',
      src: 'Radiohead_-_A_Wolf_at_the_Door_(SkySound.cc).mp3',
      color: '#ff3b3b',
    },

    {
      title: `Without You I'm Nothing`,
      artist: 'Placebo',
      cover: 'placebo.jpg',
      src: 'Placebo_-_Without_You_i_m_Nothing_Vs._David_Bowie_(SkySound.cc).mp3',
      color: '#8e7d72',
    },

    {
      title: 'Stockholm Syndrome',
      artist: 'Muse',
      cover: 'muse.jpg',
      src: 'Muse_-_Stockholm_Syndrome_(SkySound.cc).mp3',
      color: '#a020f0',
    },
    {
      title: 'Nothing Else Matters',
      artist: 'Metallica',
      cover: 'enterSandman.png',
      src: 'Metallica_-_Nothing_Else_Matters_(SkySound.cc).mp3',
      color: 'rgb(73, 72, 78)',
    },
    {
      title: 'Heart In A Cage',
      artist: 'The Strokes',
      cover: 'strokes.png',
      src: 'Heart_in_a_Cage_-_The_Strokes_(SkySound.cc).mp3',
      color: 'rgb(198, 89, 56)',
    },
    {
      title: 'Sweet Child O` Mine',
      artist: 'Guns N` Roses',
      cover: 'gunsNroses.jpg',
      src: 'Guns_N_Roses_-_09._Sweet_Child_O_Mine_(SkySound.cc).mp3',
      color: 'rgb(219, 74, 74)',
    },
  ];

  get song() {
    return this.songs[this.currentIndex];
  }

  play() {

    const previous = this.currentState;

    this.audio.nativeElement.play();

    this.currentState = 'PLAYING';

    this.activateTransition();

    this.addToHistory(previous, 'PLAYING');

  }

  pause() {

    const previous = this.currentState;

    this.audio.nativeElement.pause();

    this.currentState = 'PAUSED';

    this.addToHistory(previous, 'PAUSED');

  }

  stop() {

    const previous = this.currentState;

    const audio = this.audio.nativeElement;

    audio.pause();

    audio.currentTime = 0;

    this.currentTime = 0;

    this.currentState = 'STOPPED';

    this.addToHistory(previous, 'STOPPED');

  }

  next() {

    this.currentIndex =
      (this.currentIndex + 1) % this.songs.length;

    this.loadAndPlay();

  }

  prev() {

    this.currentIndex =
      (this.currentIndex - 1 + this.songs.length)
      % this.songs.length;

    this.loadAndPlay();

  }

  selectSong(index: number) {

    this.currentIndex = index;

    this.loadAndPlay();

  }

  loadAndPlay() {

    const previous = this.currentState;

    const audio = this.audio.nativeElement;

    audio.load();

    audio.play();

    this.currentState = 'PLAYING';

    this.activateTransition();

    this.addToHistory(previous, 'PLAYING');

  }

  activateTransition() {

    this.transitionActive = true;

    setTimeout(() => {

      this.transitionActive = false;

    }, 700);

  }

  addToHistory(from: string, to: string) {

    this.history.unshift(`${from} → ${to}`);

  }

  seek(event: any) {

    const value = event.target.value;

    this.audio.nativeElement.currentTime = value;

    this.currentTime = value;

  }

  formatTime(sec: number): string {

    const m = Math.floor(sec / 60);

    const s = Math.floor(sec % 60);

    return `${m}:${s < 10 ? '0' + s : s}`;

  }

  ngAfterViewInit() {

    const audio = this.audio.nativeElement;

    audio.onloadedmetadata = () => {

      this.duration = audio.duration;

      this.cdr.detectChanges();

    };

    audio.ontimeupdate = () => {

      this.currentTime = audio.currentTime;

      this.cdr.detectChanges();

    };

    audio.onended = () => {

      this.stop();

    };

  }

}