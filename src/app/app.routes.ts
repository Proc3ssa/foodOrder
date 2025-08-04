import { Routes } from '@angular/router';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { WalkthroughComponent } from './pages/walkthrough/walkthrough.component';

export const routes: Routes = [

    {path: '', component: WelcomeComponent},
    {path: 'walkthrough', component: WalkthroughComponent},
];
