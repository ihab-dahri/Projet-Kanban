import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-board',
  standalone: true,
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class Board implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }

  getTodoTasks() { return this.tasks.filter(t => t.status === 'TODO'); }
  getDoingTasks() { return this.tasks.filter(t => t.status === 'DOING'); }
  getDoneTasks() { return this.tasks.filter(t => t.status === 'DONE'); }

  onDelete(id: number) {
    if(confirm('Voulez-vous vraiment supprimer cette tâche ?')) {
      this.taskService.deleteTask(id);
      this.tasks = this.taskService.getTasks();
    }
  }

  onChangeStatus(id: number, newStatus: 'TODO' | 'DOING' | 'DONE') {
    this.taskService.changeStatus(id, newStatus);
  }
}
