import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AboutService } from '../../../core/service/about-service';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
})
export class AboutSection implements OnInit {
  constructor(
    private aboutService: AboutService,
    private cdr: ChangeDetectorRef,
  ) {}

  abouts: any[] = [];

  form = new FormGroup({
    title: new FormControl(''),
    details: new FormControl(''),
  });

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe((data: any) => {
      this.abouts = data;
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    if (!this.form.value.title && !this.form.value.details) return;

    this.aboutService.addAbout(this.form.value).subscribe(() => {
      this.form.reset();

      this.aboutService.getAbout().subscribe((data: any) => {
        this.abouts = data;
        this.cdr.detectChanges();
      });
    });
  }

  removeItem(id: string) {
    this.aboutService.deleteItem(id).subscribe(() => {
      this.aboutService.getAbout().subscribe((data: any) => {
        this.abouts = data;
        this.cdr.detectChanges();
      });
    });
  }
}
