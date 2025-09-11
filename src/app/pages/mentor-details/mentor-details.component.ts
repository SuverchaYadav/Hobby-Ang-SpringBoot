import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DataService, Mentor } from '../../core/services/data.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-mentor-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="mentor">
      <div class="header">
        <h1>Mentor Details</h1>
        <p class="sub">Learn from world’s best professionals</p>
      </div>

      <div class="profile">
        <div class="photo" [style.background-image]="'url(' + (mentor?.image || '/assets/calligraphy.jpg') + ')'"></div>
        <div class="info" *ngIf="mentor">
          <h2>{{ mentor.name }}</h2>
          <p class="role">{{ mentor.role }}</p>
          <p class="desc">{{ mentor.bio }}</p>
          <div class="stats">
            <div class="stat"><strong>{{ mentor.enrolledCount }}K</strong><span>Enrolled</span></div>
            <div class="stat"><strong>{{ mentor.rating }}</strong><span>Rating</span></div>
            <div class="stat"><strong>{{ mentor.classesCount }}</strong><span>Classes</span></div>
          </div>
          <button class="cta" (click)="bookSession()" [disabled]="!isAuthenticated">
            {{ isAuthenticated ? 'Book a Session' : 'Login to Book' }}
          </button>
        </div>
      </div>
    </section>
  `,
  styles: `
    .mentor { padding: 60px 100px; }
    .header h1 { margin:0; font-family:'Source Sans Pro', sans-serif; font-weight:600; font-size:48px; color:#020061; }
    .header .sub { margin:10px 0 40px; color:#b2b2b2; font-size:24px; font-family:'Source Sans Pro', sans-serif; font-weight:600; }
    .profile { display:flex; gap:40px; align-items:flex-start; }
    .photo { width:520px; height:520px; border-radius:20px; background-image:url('src/assets/calligraphy.jpg'); background-size:cover; background-position:center; }
    .info h2 { margin:0 0 8px; font-family:'Source Sans Pro', sans-serif; font-weight:600; font-size:36px; color:#020061; }
    .role { margin:0 0 16px; color:#020061; font-size:24px; font-family:'Source Sans Pro', sans-serif; font-weight:600; opacity:.8; }
    .desc { margin:0 0 24px; font-size:18px; color:#333; max-width:640px; }
    .stats { display:flex; gap:30px; margin: 10px 0 30px; }
    .stat { display:flex; flex-direction:column; align-items:flex-start; }
    .stat strong { font-size:24px; color:#020061; }
    .stat span { color:#555; }
    .cta { background:#020061; color:#fff; border:none; border-radius:10px; padding:16px 28px; font-size:18px; font-weight:600; cursor:pointer; }
  `
})
export class MentorDetailsComponent implements OnInit {
  mentor: Mentor | null = null;
  isAuthenticated = false;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated;
    
    // Get mentor ID from route or use default
    const mentorId = this.route.snapshot.paramMap.get('id') || '1';
    this.loadMentor(mentorId);
  }

  loadMentor(id: string): void {
    // For now, use static data. Later, fetch from backend
    this.mentor = {
      id: '1',
      name: 'Jane Doe',
      role: 'Master Calligrapher',
      bio: '15+ years teaching experience, award-winning artist, and passionate educator.',
      image: '/assets/calligraphy.jpg',
      rating: 4.9,
      enrolledCount: 2.1,
      classesCount: 120
    };
    
    // Uncomment this when backend is ready:
    // this.dataService.getMentor(id).subscribe(mentor => {
    //   this.mentor = mentor;
    // });
  }

  bookSession(): void {
    if (this.isAuthenticated && this.mentor) {
      // TODO: Implement booking logic
      alert('Booking functionality will be implemented with backend integration');
    }
  }
}
