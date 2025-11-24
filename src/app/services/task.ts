import {Injectable} from '@angular/core';

export interface taskInterface {
  name: string;
  description: string;
  isFinished: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Task {
  public tasks: taskInterface[] = [
    {
      name: 'task 1',
      description: 'description task 1',
      isFinished: false,
    },
    {
      name: 'task 2',
      description: 'description task 2',
      isFinished: false,
    }
  ];
  constructor() {
    if(localStorage.getItem('tasks')){
      console.log('tasks');
      this.tasks = this.getTasks()
    }
  }

  addTask(newTaskName: string, newDescription: string) {
    const task = {
      name: newTaskName,
      description: newDescription,
      isFinished: false,
    }
    this.tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  delTask(id: number) {
    this.tasks.splice(id, 1);
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  changeState(id: number) {
    this.tasks[id].isFinished = !this.tasks[id].isFinished;
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getTasks() {
    const raw = localStorage.getItem('tasks');
    if (!raw) {
      return [];
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error("Erreur JSON dans localStorage :", e);
      return [];
    }
  }
  setLocalStorage(){
    if(!localStorage.getItem('tasks')) {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
  }
}
