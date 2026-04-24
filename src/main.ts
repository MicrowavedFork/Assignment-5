import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';



bootstrapApplication(App, {
  providers:[
    provideRouter(routes), provideCharts(withDefaultRegisterables()),
    
  ]
});
