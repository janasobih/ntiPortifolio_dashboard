import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HomeService } from '../../core/service/home-service';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(
    private homeService: HomeService,
    private cdr: ChangeDetectorRef,
  ) {}

  homeId: string | null = null;

  previewImage = '';
  imgFile: File | null = null;

  form = new FormGroup({
    name: new FormControl(''),
    jopDesc: new FormControl(''),
    aboutDesc: new FormControl(''),
  });

  ngOnInit(): void {
    this.homeService.getHome().subscribe((data) => {
      this.homeId = data._id;
      this.cdr.detectChanges();

      this.form.patchValue({
        name: data.name,
        jopDesc: data.jopDesc,
        aboutDesc: data.aboutDesc,
      });

      this.previewImage = data.img;
    });
  }

  createFormData() {
    const formData = new FormData();

    Object.entries(this.form.value).forEach(([key, value]) => {
      formData.append(key, value || '');
    });

    if (this.imgFile) {
      formData.append('img', this.imgFile);
    }

    return formData;
  }
  onSubmit() {
    const request = this.homeId
      ? this.homeService.updateHome(this.createFormData())
      : this.homeService.addHome(this.createFormData());

    request.subscribe((res: any) => {
      if (!this.homeId) this.homeId = res._id;
    });
  }

  onImageChange(event: any) {
    const file = event.target.files?.[0];

    this.imgFile = file;
    this.previewImage = URL.createObjectURL(file);
  }
}
