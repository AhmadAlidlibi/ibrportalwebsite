import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Hero } from "./components/hero/hero";
import {  Overview } from "./components/overview/overview";
import { About } from "./components/about/about";
import { Systems } from "./components/systems/systems";
import { ContactUs } from "./components/contact-us/contact-us";
import { Footer } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Systems, ContactUs, Footer, Overview],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('IBRPortal');
}
