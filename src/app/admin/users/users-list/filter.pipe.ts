import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../user.service';

@Pipe({
  name: 'filterUSers'
})
export class FilterUsersPipe implements PipeTransform {

  transform(users :User[] , searchTerm : string): User[] {

    if(!users || !searchTerm) {return users};
    searchTerm = searchTerm.toLowerCase();

    return users.filter(
      user => {
        user.name.toLowerCase().includes(searchTerm) ||
        user.username.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
      }

    );
  }

}
