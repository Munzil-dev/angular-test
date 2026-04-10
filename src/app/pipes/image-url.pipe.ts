import {Pipe, PipeTransform} from '@angular/core'

@Pipe({
    name: 'imageUrl'
})

export class ImageUrlPipe implements PipeTransform {

    transform(image: string): string {
        return `assets/image/${image}`
    }
}