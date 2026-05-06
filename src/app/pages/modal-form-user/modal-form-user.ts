import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-modal-form-user',
  standalone: false,
  templateUrl: './modal-form-user.html',
  styleUrl: './modal-form-user.scss',
})
export class ModalFormUser {
  formUser: FormGroup;
  constructor( 
  public dialogRef: MatDialogRef<ModalFormUser>,  
  private formBuilder: FormBuilder ) {}

  ngOninit(){
    this.buildForm();
  }

  buildForm(){
    this.formUser = this.formBuilder.group({
      name:[null, [Validators.required, Validators.minLength(2), Validators.maxLength(100), Validators.pattern(/^[A-Za-zÀ-ÿ\s]+$/)]],  
      cpf:[null, [Validators.required, Validators.pattern(/^\d{11}$|^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
      fone:[null, [Validators.required, Validators.pattern(/^(\d{10,11}|\(\d{2}\)\s?\d{4,5}-\d{4})$/)]],
      email:[null, [Validators.required, Validators.email, Validators.maxLength(150)]],
      cep:[null, [Validators.required, Validators.pattern(/^\d{8}$|^\d{5}-\d{3}$/)]],
      rua:[null, [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
      num:[null, [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      compl:[null, [Validators.maxLength(100)]],
      bairro:[null, [Validators.required, Validators.minLength(2)]],
      cidade:[null, [Validators.required, Validators.minLength(2), Validators.pattern(/^[A-Za-zÀ-ÿ\s]+$/)]],
      estado:[''],
      status:[''],
    });
  }
}
