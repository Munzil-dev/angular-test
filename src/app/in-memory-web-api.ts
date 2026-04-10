import { Injectable } from "@angular/core";
import { InMemoryDbService } from "angular-in-memory-web-api";
import { Guid } from "guid-typescript";
import { Task } from "./types/Task";

@Injectable({providedIn: 'root'})
export class InMemoryDataService implements InMemoryDbService {
    
    createDb() {
        const getTasks = <Task[]>[
            {
                id: Guid.create().toString(),
                title: 'Задача 1',
                status: 'Новая',
                owner: '',
                dueDate: new Date()
            }, 
            {
                id: Guid.create().toString(),
                title: 'Задача 2',
                status: 'В работе',
                owner: 'Аглиуллин М.И.',
                dueDate: new Date()
            },
             {
                id: Guid.create().toString(),
                title: 'Задача 3',
                status: 'Новая',
                owner: '',
                dueDate: new Date()
            }
        ]
        return { getTasks }
    }
    

}