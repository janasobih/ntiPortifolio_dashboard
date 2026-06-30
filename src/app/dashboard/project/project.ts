import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ProjectService } from '../../core/service/project-service';
import { IProject } from '../../core/model/project.model';

@Component({
  selector: 'app-project',
  imports: [ReactiveFormsModule],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project implements OnInit {
  constructor(
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef,
  ) {}

  projects: IProject[] = [];

  myForm = new FormGroup({
    title: new FormControl(''),
    desc: new FormControl(''),
    tech: new FormControl(''),
    githubLink: new FormControl(''),
    liveDemo: new FormControl(''),
    img: new FormControl(null),
  });

  ngOnInit(): void {
    this.projectService.getProject().subscribe((data) => {
      this.projects = data;
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    let formData = new FormData();

    formData.append('title', this.myForm.value.title!);
    formData.append('desc', this.myForm.value.desc!);
    formData.append('tech', this.myForm.value.tech!);
    formData.append('githubLink', this.myForm.value.githubLink!);
    formData.append('liveDemo', this.myForm.value.liveDemo!);
    formData.append('img', this.myForm.value.img!);

    this.projectService.addProject(formData).subscribe((data) => {
      this.projects.unshift(data);
      this.myForm.reset();
    });
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];

      this.myForm.patchValue({
        img: file,
      });
    }
  }

  deleteProject(id: string) {
    this.projectService.deleteProject(id).subscribe(() => {
      this.projects = this.projects.filter((p) => p._id !== id);
    });
  }

  // editProject(project: IProject) {
  //   this.myForm.patchValue({
  //     title: project.title,
  //     desc: project.desc,
  //     tech: project.tech.join(''),
  //     githubLink: project.githubLink,
  //     liveDemo: project.liveDemo,
  //   });
  // }
}
