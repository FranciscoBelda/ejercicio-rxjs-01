import {FormControl, ValidationErrors} from '@angular/forms';

export class FormValidators {
  static notOnlyWhiteSpace(control: FormControl): ValidationErrors | null{
    if ((control.value != null) && (control.value.trim().length == 0)) {
      return {notOnlyWhiteSpace: true};
    }else {
      return null;
    }
  }

  static allowedExtension(regex: RegExp): ValidationErrors | null{
    return (control: FormControl): ValidationErrors | null => {
      const allowed = regex.test(control.value);
      return allowed? null: {allowedExtension: true}
    }
  }
}
