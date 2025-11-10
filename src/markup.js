export function imageTemplate(image) {
  return `<li data-alt="${image.alt}">
      <a href="${image.src}"><img src="${image.src}" alt="${image.alt}" height="200"/></a>
       <button type="button" class="js-show-btn">show details</button>
    </li>`;
}

export function imagesTemplate(images) {
  return images.map(imageTemplate).join('');
}
