import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  lists:any=[]
  task=""
  editIndex:number|null=null
  editTask=""
  checked:boolean=false
  addTask(){
    if(this.task.trim()){
    this.lists.push(this.task)
    this.task=""
    }
    
  }
  deleteList(i:number){
    this.lists.splice(i,1);
  }
  editList(i:number){
    this.editIndex=i;
    this.editTask=this.lists[i];
    
  }
  saveEdit(){
    if(this.editIndex!=null){
      this.lists[this.editIndex]=this.editTask
      this.editIndex=null;
      this.editTask=""
    }
  }
}
