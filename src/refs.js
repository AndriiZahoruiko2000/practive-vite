import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

export const form = document.querySelector('.js-img-form');
export const list = document.querySelector('.js-gallery');
export let photos = [];
export const gallery = new SimpleLightbox('.gallery  a', {
  /* options */
});
