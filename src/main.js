import { form, list } from './refs';
import { formSubmit, handleButtonClick, loadData } from './form-submit';

//!================================================

form.addEventListener('submit', formSubmit());

//!================================================

list.addEventListener('click', handleButtonClick);

//!================================================

document.addEventListener('DOMContentLoaded', loadData);
