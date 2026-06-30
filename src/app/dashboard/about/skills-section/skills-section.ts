import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SkillsService } from '../../../core/service/skills.service';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-skills-section',
  imports: [ReactiveFormsModule],
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.css',
})
export class SkillsSection implements OnInit {
  constructor(
    private skillsService: SkillsService,
    private cdr: ChangeDetectorRef,
  ) {}

  skills: any[] = [];

  form = new FormGroup({
    skill: new FormControl(''),
  });

  ngOnInit(): void {
    this.skillsService.getSkills().subscribe((data) => {
      this.skills = data;
      this.cdr.detectChanges();
    });
  }

  addSkill() {
    this.skillsService.addSkill(this.form.value).subscribe(() => {
      this.form.reset();
      this.skillsService.getSkills().subscribe((data) => {
        this.skills = data;
        this.cdr.detectChanges();
      });
    });
  }

  deleteSkill(id: string) {
    this.skillsService.deleteSkill(id).subscribe(() => {
      this.skillsService.getSkills().subscribe((data) => {
        this.skills = data;
        this.cdr.detectChanges();
      });
    });
  }
}
