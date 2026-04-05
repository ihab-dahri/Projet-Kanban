import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  
  newTask: Task = {
    id: 0,
    title: '',
    description: '',
    status: 'TODO'
  };

  constructor(private taskService: TaskService, private router: Router) {}

  onSubmit() {
    if(this.newTask.title.trim() === '') {
      alert("Le titre est obligatoire !");
      return;
    }
    
    this.taskService.addTask({...this.newTask});
    this.router.navigate(['/board']);
  }

  onCancel() {
    this.router.navigate(['/board']);
  }
}
