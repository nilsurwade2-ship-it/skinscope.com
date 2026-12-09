document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.navigation');
  if(menu&&nav) menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'));});
  const searchBtn=document.querySelector('.search-button'), panel=document.querySelector('.search-panel');
  if(searchBtn&&panel){searchBtn.addEventListener('click',()=>{panel.classList.toggle('open');const input=panel.querySelector('input');if(input)input.focus();});}
  const searchInput=document.querySelector('[data-search-input]'), results=document.querySelector('[data-search-results]');
  const pages=[
    ['Skincare guide','skincare.html','Learn skin basics, skin types, routines and common concerns.'],
    ['Ingredient library','ingredients.html','Understand common skincare ingredients and their uses.'],
    ['Products directory','products.html','Browse product categories and product selection guidance.'],
    ['Hair and grooming','grooming.html','Haircare and basic grooming education.'],
    ['Journal','journal.html','Read practical skincare education articles.'],
    ['Reviews','reviews.html','Read and submit community product reviews.']
  ];
  if(searchInput&&results) searchInput.addEventListener('input',()=>{
    const q=searchInput.value.trim().toLowerCase();results.innerHTML='';
    if(!q)return;
    pages.filter(p=>p.join(' ').toLowerCase().includes(q)).forEach(p=>{const a=document.createElement('a');a.href=p[1];a.textContent=p[0]+' — '+p[2];results.appendChild(a);});
    if(!results.children.length)results.textContent='No matching pages found.';
  });
  const reviewForm=document.querySelector('#review-form');
  if(reviewForm){
    const list=document.querySelector('#review-list');
    const read=()=>{try{return JSON.parse(localStorage.getItem('skinscopeReviews')||'[]')}catch{return[]}};
    const render=()=>{const reviews=read();list.innerHTML='';if(!reviews.length){list.innerHTML='<div class="empty-state">No community reviews have been submitted on this browser yet.</div>';return;}
      reviews.slice().reverse().forEach(r=>{const card=document.createElement('article');card.className='review';const title=document.createElement('strong');title.textContent=r.product;const stars=document.createElement('div');stars.className='rating';stars.textContent='★'.repeat(r.rating)+'☆'.repeat(5-r.rating);const detail=document.createElement('p');detail.textContent=r.text;const author=document.createElement('small');author.textContent='By '+r.name+' · '+r.date;card.append(title,stars,detail,author);list.appendChild(card);});
    };
    render();
    reviewForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(reviewForm);const reviews=read();reviews.push({name:d.get('name'),product:d.get('product'),rating:Number(d.get('rating')),text:d.get('review'),date:new Date().toLocaleDateString()});localStorage.setItem('skinscopeReviews',JSON.stringify(reviews));reviewForm.reset();render();document.querySelector('#review-status').textContent='Review saved in this browser.';});
  }
  const productSearch=document.querySelector('[data-product-search]');
  if(productSearch){productSearch.addEventListener('input',()=>{const q=productSearch.value.toLowerCase();document.querySelectorAll('.product-card').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));});}
});
