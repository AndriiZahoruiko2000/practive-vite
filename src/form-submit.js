import notie from 'notie';
import 'notie/dist/notie.min.css';
//!================================================
import { imagesTemplate, imageTemplate } from './markup';
import { loadFromLS, saveToLS } from './storage';
import { form, gallery, list, photos } from './refs';
//!================================================
export const formSubmit = e => {
  e.preventDefault();
  const formData = new FormData(form);

  const url = formData.get('image-url');
  const alt = formData.get('image-alt');

  const image = {
    src: url,
    alt: alt,
  };

  const result = imageTemplate(image);
  list.insertAdjacentHTML('afterbegin', result);
  photos.push(image);
  saveToLS('info', photos);
  gallery.refresh();

  form.reset();
};
//!================================================
export const handleButtonClick = e => {
  console.log();
  if (e.target.nodeName !== 'BUTTON') return;
  const decr = e.target.closest('li').dataset.alt;

  notie.alert({
    text: decr,
  });
};
//!================================================
export const loadData = e => {
  let loadPhotos = loadFromLS('info') || [];
  const markup = imagesTemplate(loadPhotos);
  list.innerHTML = markup;
  photos.push(...loadPhotos);
};
