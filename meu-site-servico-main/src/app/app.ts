import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Cta } from './components/cta/cta';
import { Footer } from './components/footer/footer';
import { Services } from './components/services/services';
import { Showcase } from './components/showcase/showcase';
import { Faq } from './components/faq/faq';
import { MissionValues } from './components/mission-values/mission-values';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    Header,
    Hero,
    Services,
    Showcase,
    Faq,
    MissionValues,
    Cta,
    Footer,
    MatSidenavModule,
    MatListModule,
],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
