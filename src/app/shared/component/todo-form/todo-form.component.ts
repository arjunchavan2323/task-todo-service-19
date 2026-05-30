import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { itodo } from '../../model/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
@ViewChild('todoform') todoform!:NgForm
isineditmode : boolean=false
editobjid!:itodo
  constructor(private _todoservice : TodoService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
   this.patchvalue()
  }

  patchvalue(){
     this._todoservice.editobservable
    .subscribe({
      next:data => {
        this.todoform.form.patchValue(data)
        this.editobjid=data
        this.isineditmode=true
      },
      error:err=> {
        console.log(err);
        
      }
    })
  }

  onsubmit(){
    if(this.todoform.valid){
      let new_todo:itodo={
        ...this.todoform.value,
        id:Date.now().toString()
      }
      this._todoservice.createaddtodo(new_todo)
      .subscribe({
        next:data=> {
this._snackbar.opensnackbar(data.msg)
this.todoform.reset()
        },
        error:err=> {
this._snackbar.opensnackbar(err.msg)

        }
      })
    }
  }

  onupdate(){
    if(this.todoform.valid){
      let new_updatetodo:itodo={
      ...this.todoform.value,
      id:this.editobjid.id
      }
      this._todoservice.onupdate(new_updatetodo)
      .subscribe({
        next:data => {
          this._snackbar.opensnackbar(data.msg)
          this.isineditmode=false
          this.todoform.reset()
        },
        error:err=> {
          this._snackbar.opensnackbar(err.msg)

        }
      })
      
    }
  }

}
