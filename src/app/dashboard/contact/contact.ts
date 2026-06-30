import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/service/contact-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IContact } from '../../core/model/contact.model';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  constructor(
    private contactService: ContactService,
    private cdr: ChangeDetectorRef,
  ) {}

  contact = new FormGroup({
    label: new FormControl(''),
    value: new FormControl(''),
  });

  contacts: IContact[] = [];

  ngOnInit(): void {
    this.contactService.getContact().subscribe((data: IContact[]) => {
      this.contacts = data;
      this.cdr.detectChanges();
    });
  }

  onSubmit() {
    this.contactService.addContact(this.contact.value).subscribe((data) => {
      this.contacts.push(data);
      this.contact.reset();
    });
  }

  deleteContact(contact: IContact) {
    this.contactService.deleteContact(contact._id!).subscribe((data) => {
      this.contacts = this.contacts.filter((c) => c._id !== contact._id);
    });
  }
}
