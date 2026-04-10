import { patchState, signalState, signalStore, signalStoreFeature, type, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { exhaustMap, forkJoin, mergeMap, pipe, tap } from 'rxjs';
import { setAllEntities, withEntities} from '@ngrx/signals/entities';
import { Task } from '../types/Task';
import { computed, inject } from '@angular/core';
import { TaskService } from '../service/task-service';

export type CommonStore = {
    loading: boolean;
};

export const CommonStore = signalStore(
    { providedIn: 'root' },
    withState<CommonStore>({
        loading: false
    }),
    withTasks(),
    
    withMethods((store, taskService = inject(TaskService)) => ({
        taskData: rxMethod<void>(
            pipe(
                mergeMap(() => {
                    return forkJoin([taskService.getTasks()]);
                }),
                tap(([taskItems]) => {
                    store.setTaskData(taskItems)
                })
            )
        )
    })),
    
    withComputed((store) => ({
        tasks: computed(()=>{
            return store.tasksEntities()
        }),
        //tasksByStage: computed(() => {
            //return store.tasksEntities().filter((item) => item.status === status )
        //})
    }))
);

export function withTasks() {
    return signalStoreFeature(
        withEntities({
            entity: type<Task>(),
            collection: 'tasks'
        }),
        withMethods((store) => ({
            setTaskData(items: Task[]): void {
                patchState(store, setAllEntities(items, { collection: 'tasks' }))
            } 
        }))
    );
}