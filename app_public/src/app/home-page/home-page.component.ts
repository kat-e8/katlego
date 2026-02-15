import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit {

  public pageContent = {
    header: {
      title: 'Katlego Gagoopane',
      strapline: 'Customer Success Engineer'
    },
    sideBar: {
      main: 'I\'m really passionate about the application of DevOps Practices in Industrial Automation processes.',
      sub: 'My role includes tech support, setting up test environments and providing training to Engineers.'
    }
  };


  constructor() { }

  ngOnInit() {
  }

}
