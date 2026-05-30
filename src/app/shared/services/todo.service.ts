import { Injectable } from '@angular/core';
import { ires, itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private editsubjec$:Subject<itodo>=new Subject<itodo>()

  editobservable =this.editsubjec$ as Observable<itodo>
  constructor() { }

  todoArray:Array<itodo> = [
  { task: "Learn Angular", 
    id:'1255'
  },
  { task: "Practice JavaScript",
     id:'127'
   },
  { task: "Build Project" ,
     id:'1562'
  },
  { task: "Push Code to Git",
     id:'124'
   }
];
 
editpatchemitvalue(todoedit:itodo){
  this.editsubjec$.next(todoedit)
}

fetchtodos():Observable<Array<itodo>>{
  return of(this.todoArray)


}





createaddtodo(todo:itodo):Observable <ires<itodo>> {
  this.todoArray.push(todo)
  return of({
    msg:`Todo item is ${todo.task}  Addded sucessfully `,
    data:todo
  })
}


removedtodo(id:string):Observable<ires<itodo>>{
  let getindex=this.todoArray.findIndex(t => (t.id===id))
  let removed=this.todoArray.splice(getindex, 1)
  return of({
    msg:`Todo is ${removed[0].id} removed are succefully `,
    data:removed[0]
  })
}


onupdate(update:itodo):Observable<ires<itodo>>{
  let getindex=this.todoArray.findIndex(t => (t.id===update.id))
  this.todoArray[getindex]=update
  return of({
    msg:`Todo Item is update ${update.task}`,
    data:update
  })
}
}
