import { Component } from '@angular/core';
import{ UsernameInput } from '../username-input/username-input';
import{PasswordInput} from '../password-input/password-input';

@Component({
  selector: 'app-login',
  imports: [ UsernameInput  ,PasswordInput],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

}
