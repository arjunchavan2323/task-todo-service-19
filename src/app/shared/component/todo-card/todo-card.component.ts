import { Component, OnInit } from '@angular/core';
import { itodo } from '../../model/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-card',
  templateUrl: './todo-card.component.html',
  styleUrls: ['./todo-card.component.scss']
})
export class TodoCardComponent implements OnInit {
TodoArr:Array<itodo>=[]
  constructor(private _todoservice : TodoService,
    private _snackbar : SnackbarService,
    private _matdailog : MatDialog
  ) { }

  ngOnInit(): void {
    this._todoservice.fetchtodos()
    .subscribe({
      next:data => {
        this.TodoArr=data
      },
      error:err=> {
        console.log(err);
        
      }
    })
  }

  ondelete(todoid:string){
    let config=new MatDialogConfig()
    config.width='400px'
    config.disableClose=true
    config.data=`ARE YOU SURE DELETE DATA DB`
   let matref= this._matdailog.open(GetconfirmComponent, config)
   matref.afterClosed()
   .subscribe((isconform) => {
    if(isconform){
 this._todoservice.removedtodo(todoid) 
   .subscribe({
    next:data=> {
      this._snackbar.opensnackbar(data.msg)
    },
    error:err=> {
      this._snackbar.opensnackbar(err.msg)
    }
   })
    }
   })
  
  }


  trackbytodo(index :number, todo:itodo){
    return todo.id
  }

  oneditbtn(edittodo:itodo){
    this._todoservice.editpatchemitvalue(edittodo)
  }

}
