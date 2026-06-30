import { Component } from '@angular/core';

import { AboutSection } from './about-section/about-section';
import { SkillsSection } from './skills-section/skills-section';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about',

  imports: [AboutSection, SkillsSection],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
