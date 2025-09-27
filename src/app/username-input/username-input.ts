import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usename-input',
  imports: [FormsModule],
  templateUrl: './username-input.html',
  styleUrl: './username-input.css'
})
export class UsernameInput {
  
  username: string= '';
  ngOnInit(){

  }
  onKeyUp(){
    if(this.username  ! == " " && this.username !== null && this.username !== undefined){
      alert('Username: ' + this.username);
    }else{
      alert('Username is empty')
    }
  }

}