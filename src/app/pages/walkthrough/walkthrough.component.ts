import { Component } from '@angular/core';

@Component({
  selector: 'app-walkthrough',
  imports: [],
  templateUrl: './walkthrough.component.html',
  styleUrl: './walkthrough.component.scss'
})
export class WalkthroughComponent {

  imageUrl = 'assets/images/walk2.png';
  buttonText = 'Continue';

  info = {
    heading: 'All your favourite foods',
    description : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod.'
  }

  changeData(){

    this.imageUrl = 'assets/images/walk1.png';
    this.buttonText = 'Get Started';

    this.info = {
      heading : 'All your favourite drinks',
      description : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod'
    }
    
}

}
