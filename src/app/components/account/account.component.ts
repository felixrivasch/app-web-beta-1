import { Component, OnDestroy } from '@angular/core';
import { SubscriptionStatus } from 'src/app/enum/subscription-status';
import { UserSummary } from 'src/app/model/userSummary';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent implements OnDestroy{
    subscription: SubscriptionStatus;

    activeUser!: UserSummary;
    
    // constructor(private chatService: ChatService) { 
    //     this.subscription = this.chatService.activeUser$.subscribe(data => this.activeUser = data);
    // }

    ngOnDestroy() {
        // this.subscription.unsubscribe();
    }
}
