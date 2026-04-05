import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private n_tasks= 3
  private tasks: Task[] = [
    { id: 1, title: 'Faire le projet Angular', description: 'Créer les composants et le service.', status: 'TODO' },
    { id: 2, title: 'Mettre en place le CSS', description: 'S\'inspirer des maquettes Jira.', status: 'DOING' },
    { id: 3, title: 'Installer Node.js', description: 'Prérequis pour lancer Angular.', status: 'DONE' }
  ];

  constructor() { }
  
  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(newTask: Task) {
    ++this.n_tasks
    newTask.id = Math.floor(this.n_tasks);
    this.tasks.push(newTask);
    
  }

  deleteTask(id: number) {
    const index = this.tasks.findIndex(t => t.id === id);
    
      this.tasks.splice(index, 1);
    
  }

  changeStatus(id: number, newStatus: 'TODO' | 'DOING' | 'DONE') {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = newStatus;
    }
  }
}
