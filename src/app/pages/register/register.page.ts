import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {

  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rol: ['', Validators.required],
    });
  }

  async onRegister() {
    
    if (this.registerForm.invalid) {
      const alert = await this.alertCtrl.create({
        header: 'Formulario incompleto',
        message: 'Por favor, completa todos los campos correctamente.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    const { nombre, email, rol } = this.registerForm.value;

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios') || '[]');
    usuariosGuardados.push({ nombre, email, rol });
    localStorage.setItem('usuarios', JSON.stringify(usuariosGuardados));

    const alert = await this.alertCtrl.create({
      header: 'Registro exitoso',
      message: `Bienvenido ${nombre}, tu cuenta ha sido creada correctamente.`,
      buttons: ['OK'],
    });
    await alert.present();

    this.router.navigate(['/login']);
  }
}
