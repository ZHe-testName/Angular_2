import { Component, OnInit, OnDestroy, DestroyRef, inject, signal, effect } from '@angular/core';
import { DashboardItemComponent } from '../dashboard-item/dashboard-item.component';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [DashboardItemComponent],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
// Here OnInit implementation needs to force our class has correct ngOnInit hook
export class ServerStatusComponent implements 
OnInit
// , OnDestroy 
{
  // Signal aso also have some lice lifecycle hook

  currentStatus = signal<'online' | 'offline' | 'unknown'>('online');
  // Signals changes are auto subscribed in template
  // Bat in component subscription we must to use effect method

  // constructor() {
  //   effect(() => {
  //     console.log('MMMMMM', this.currentStatus());
  //   })
  // }

  // currentStatus = 'online';

  // private intervalIdx?: number; 

  private destroyRef = inject(DestroyRef);

  // ngOnInit() {
  //   const intervalIdx = setInterval(() => {
  //     const rnd = Math.random()

  //     if (rnd < 0.5) this.currentStatus = 'online'
  //     else if (rnd > 0.5 && rnd < 0.9) this.currentStatus = 'offline'
  //     else this.currentStatus = 'online'

  //     this.destroyRef.onDestroy(() => {
  //       clearInterval(intervalIdx);
  //     })
  //   }, 5000);
  // }

  // Signals approach
  ngOnInit() {
    const intervalIdx = setInterval(() => {
      const rnd = Math.random()

      if (rnd < 0.5) this.currentStatus.set('online')
      else if (rnd > 0.5 && rnd < 0.9) this.currentStatus.set('offline')
      else this.currentStatus.set('unknown')

      this.destroyRef.onDestroy(() => {
        clearInterval(intervalIdx);
      })
    }, 5000);
  }

  // Modern alternative of ngOnDestroy is DestroyRef
  // This is the class what give to another way of destroying execution
  // ngOnDestroy(): void {
  //   clearInterval(this.intervalIdx);
  // }
}
