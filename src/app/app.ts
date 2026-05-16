import { Component, OnInit, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ApiService } from './services/api';
import { User } from './models/user.interface';
import { Post } from './models/post.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  users = signal<User[]>([]);
  loading = signal(true);
  error = signal('');

  posts = signal<Post[]>([]);
  loadingPosts = signal(true);
  postsError = signal('');

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getUsers().subscribe({
      next: (data: User[]) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set('Error loading users: ' + err.message);
        this.loading.set(false);
        console.error('Error:', err);
      }
    });

    this.apiService.getPosts().subscribe({
      next: (data: Post[]) => {
        this.posts.set(data);
        this.loadingPosts.set(false);
      },
      error: (err: Error) => {
        this.postsError.set('Error loading posts: ' + err.message);
        this.loadingPosts.set(false);
        console.error('Error:', err);
      }
    });
  }
}
