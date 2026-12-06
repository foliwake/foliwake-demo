// Article pages (Drupal articles, template "article"): the site chrome, a link
// back to the list above the title, the reading time under it, the lead image as
// a figure and a way on to the other articles at the end.
import { addSiteChrome, labels, listPath, pageLanguage } from '../../scripts/site.js';

const WORDS_PER_MINUTE = 220;

const TEXT = {
  en: { back: 'All articles', more: 'More from the kitchen', minutes: (n) => `${n} min read` },
  es: { back: 'Todos los artículos', more: 'Más de la cocina', minutes: (n) => `${n} min de lectura` },
};

function readingMinutes(main) {
  const words = main.textContent.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function backLink() {
  const nav = document.createElement('p');
  nav.className = 'article-back';
  const back = document.createElement('a');
  back.href = listPath();
  back.textContent = TEXT[pageLanguage()].back;
  nav.append(back);
  return nav;
}

function byline(main) {
  const line = document.createElement('p');
  line.className = 'article-byline';
  line.textContent = TEXT[pageLanguage()].minutes(readingMinutes(main));
  return line;
}

// The end of the article: the way on to the list.
function articleEnd() {
  const end = document.createElement('p');
  end.className = 'article-end';
  const link = document.createElement('a');
  link.href = listPath();
  link.textContent = TEXT[pageLanguage()].more;
  end.append(link);
  return end;
}

// The engine writes the lead image as <p><img></p> right after the title.
function leadImage(title) {
  const next = title?.nextElementSibling;
  if (!next || next.tagName !== 'P' || next.children.length !== 1 || next.firstElementChild.tagName !== 'IMG') return;
  if (next.textContent.trim() !== '') return;
  const figure = document.createElement('figure');
  figure.className = 'article-lead';
  figure.append(next.firstElementChild);
  next.replaceWith(figure);
}

function enhance() {
  addSiteChrome();
  const main = document.querySelector('main');
  if (!main) return;
  main.classList.add('article');
  const title = main.querySelector('h1');
  const minutes = byline(main);
  if (title) {
    title.before(backLink());
    leadImage(title);
    title.after(minutes);
  }
  main.append(articleEnd());
  document.title = `${document.title} · ${labels().articles}`;
}

enhance();
