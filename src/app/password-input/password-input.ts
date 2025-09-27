import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  imports: [FormsModule],
  templateUrl: './password-input.html',
  styleUrl: './password-input.css'
})
export class PasswordInput {
    password: string= '';
    
    ngOnInit(){

    }
    onKeyUp(){
      if(this.password !== "" && this.password !== null && this.password !== undefined){
      alert('Password: ' + this.password);
    }else{
      alert('Password is empty')
    }
    }



}
