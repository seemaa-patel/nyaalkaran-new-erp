import { Component, OnInit, ViewChild, ElementRef, Inject, Renderer2 } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(
    @Inject(DOCUMENT) private document: Document, 
    private renderer: Renderer2,
    private router: Router,
    private auth:AuthService
  ) { }

  userName: string = '';
  email: string = '';
  userId: string = '';
  elapsedTime: string = "00:00:00";
  isRunning: boolean = false;
  isStopped: boolean = false;
  interval: any;
employeePhotoUrl: string = '';

  ngOnInit(): void {
      const id = localStorage.getItem('userId') || '';
      this.restoreTimerState();
      setTimeout(() => {
        // this.initializeUserDetails();
        this.userName = localStorage.getItem('name') || 'Guest User';
        this.email = localStorage.getItem('email') || '';
        const id = localStorage.getItem('userId') || '';
        this.employeePhotoUrl = localStorage.getItem('userPhoto') || 'assets/images/others/404.svg';
      const lastPartOfId = id.split('-').pop() || '';
      this.userId = lastPartOfId;
    }, 1000); // Delay to ensure localStorage is populated
  }

  /**
   * Sidebar toggle on hamburger button click
   */
  toggleSidebar(e: Event) {
    e.preventDefault();
    this.document.body.classList.toggle('sidebar-open');
  }

  /**
   * Logout
   */
  onLogout(e: Event) {
this.auth.logout();
    e.preventDefault();
    localStorage.removeItem('isLoggedin');

    if (!localStorage.getItem('isLoggedin')) {
      this.router.navigate(['/auth/login']);
    }
  }
startTimer() {
  const today = this.getTodayDate();

  localStorage.setItem("timer_date", today);
  localStorage.setItem("timer_start", Date.now().toString());
  localStorage.setItem("timer_stopped", "false");

  this.isRunning = true;
  this.isStopped = false;

  this.runTimer();
}

stopTimer() {
  this.isRunning = false;
  this.isStopped = true;
  clearInterval(this.interval);

  localStorage.setItem("timer_stopped", "true");
}

runTimer() {
  this.interval = setInterval(() => {
    const start = Number(localStorage.getItem("timer_start") || 0);
    const diff = Date.now() - start;

    this.elapsedTime = this.formatTime(diff);
  }, 1000);
}
restoreTimerState() {
  const savedDate = localStorage.getItem("timer_date");
  const today = this.getTodayDate();

  // If date changed → reset everything
  if (savedDate !== today) {
    localStorage.removeItem("timer_date");
    localStorage.removeItem("timer_start");
    localStorage.removeItem("timer_stopped");
    this.elapsedTime = "00:00:00";
    return;
  }

  const stopped = localStorage.getItem("timer_stopped") === "true";

  if (!stopped && localStorage.getItem("timer_start")) {
    this.isRunning = true;
    this.runTimer();
  } else {
    this.isRunning = false;
  }

  this.isStopped = stopped;
}

formatTime(ms: number): string {
  let totalSeconds = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${this.pad(hrs)}:${this.pad(mins)}:${this.pad(secs)}`;
}

pad(num: number): string {
  return num < 10 ? "0" + num : num.toString();
}

getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}
}
