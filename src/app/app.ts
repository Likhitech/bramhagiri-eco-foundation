import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Team } from './team/team';
import { Help } from './help/help';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Team, Help, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}