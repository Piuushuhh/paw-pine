import assert from 'node:assert/strict';
const targets = await (await fetch('http://127.0.0.1:9241/json/list')).json();
const page = targets.find(target => target.type === 'page');
if (!page) throw new Error('Chrome page target not found');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
let seq=0;
const pending=new Map(),errors=[];
ws.onmessage=event=>{
 const msg=JSON.parse(event.data);
 if(msg.method==='Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.text);
 if(msg.method==='Runtime.consoleAPICalled'&&msg.params.type==='error') errors.push(msg.params.args.map(a=>a.value||a.description).join(' '));
 if(pending.has(msg.id)){const p=pending.get(msg.id);clearTimeout(p.timer);pending.delete(msg.id);msg.error?p.reject(msg.error):p.resolve(msg.result)}
};
const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(new Error('Timed out: '+method))},10000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}))});
const evaluate=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.text);return r.result.value};
const until=async expression=>{for(let i=0;i<300;i++){if(await evaluate(expression))return;await new Promise(r=>setTimeout(r,50))}throw new Error('Condition not met: '+expression)};
const click=selector=>evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
const select=async(selector,value)=>evaluate(`{const f=document.querySelector(${JSON.stringify(selector)});f.value=${JSON.stringify(value)};f.dispatchEvent(new Event('change',{bubbles:true}))}`);
const navigate=async path=>{await call('Page.navigate',{url:'http://127.0.0.1:4173'+path});await until(`location.pathname===${JSON.stringify(path)}&&!!document.querySelector('main h1')`)};
let previousBag;
try{
 await call('Page.enable');await call('Runtime.enable');await navigate('/');
 assert.equal(await evaluate("!!document.querySelector('.pet-world')"),false);
 assert.match(await evaluate("document.querySelector('.hero h1').innerText"),/Find your/);
 previousBag=await evaluate("localStorage.getItem('paw-and-pine:cart')");
 await evaluate("localStorage.removeItem('paw-and-pine:cart')");
 await navigate('/pets');await until("document.querySelectorAll('.explorer-grid .pet-card').length===8");
 await select('.filters select','Under 3 months');await until("document.querySelectorAll('.explorer-grid .pet-card').length===3");
 assert.deepEqual(await evaluate("[...document.querySelectorAll('.explorer-grid h3')].map(n=>n.textContent)"),['Pippin','Sunny & Sage','Miso']);
 await select('.filters select','3+ months');await until("document.querySelectorAll('.explorer-grid .pet-card').length===5");
 await click('.explorer-grid .pet-card-link');await until("!!document.querySelector('.mini-form')");
 await evaluate("document.querySelector('.mini-form input[type=email]').value='smoke@example.test';document.querySelector('.mini-form').requestSubmit()");await until("!!document.querySelector('.detail-copy .success-box')");
 await click('.related .pet-card-link');await until("!!document.querySelector('.mini-form')&&!document.querySelector('.detail-copy .success-box')");
 assert.equal(await evaluate("document.querySelectorAll('.nav a')[1].getAttribute('aria-current')"),'page');
 await navigate('/shop');await select('.shop-controls select','Price: low to high');await until("document.querySelector('.shop-grid .product-info>b').textContent==='$24'");
 await click('.shop-grid .product-photo');await until("!!document.querySelector('.detail-copy>.button')");await click('.detail-copy>.button');await until("document.querySelector('.bag-btn i')?.textContent==='1'");
 await click('.bag-btn');await until("!!document.querySelector('.cart-drawer')");await click('.cart-drawer .qty button:last-child');await until("document.querySelector('.cart-drawer .qty span').textContent==='2'");
 assert.equal(await evaluate("document.querySelector('.cart-bottom>p b').textContent"),'$48.00');
 await call('Page.reload');await until("document.querySelector('.bag-btn i')?.textContent==='2'");
 await click('.bag-btn');await until("!!document.querySelector('.cart-drawer')");await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await until("!document.querySelector('.cart-drawer')");
 await click('.bag-btn');await until("!!document.querySelector('.cart-item .remove')");await click('.cart-item .remove');await until("!!document.querySelector('.empty-cart')");
 await call('Page.reload');await until("!!document.querySelector('.bag-btn')&&!document.querySelector('.bag-btn i')");
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await click('.mobile-toggle');await until("document.querySelector('.mobile-toggle').getAttribute('aria-expanded')==='true'");await click('.nav a[href="/contact"]');await until("!!document.querySelector('.contact-form')&&!document.querySelector('.nav-open')");
 await select('.contact-form select','Plan a visit');await until("!!document.querySelector('.contact-form input[type=date]')");assert.equal(await evaluate("document.querySelector('.contact-form').checkValidity()"),false);
 await evaluate(`{const f=document.querySelector('.contact-form');f.querySelector('input[placeholder="Your name"]').value='Demo';f.querySelector('input[type=email]').value='smoke@example.test';f.querySelector('textarea').value='A visit please';f.requestSubmit()}`);await until("!!document.querySelector('.contact-form-card .success-box')");

 await navigate('/services');await click('.service-card .button');await until("!!document.querySelector('.booking-modal')");assert.equal(await evaluate("document.querySelector('.booking-modal').closest('main').inert"),false);assert.equal(await evaluate("document.querySelector('.booking-modal').contains(document.activeElement)"),true);await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await until("!document.querySelector('.booking-modal')");
 await navigate('/signup');
 assert.equal(await evaluate("document.querySelector('.auth-form').checkValidity()"),false);
 await evaluate(`{const f=document.querySelector('.auth-form');f.elements.name.value='Taylor';f.elements.email.value='test@example.com';f.elements.password.value='password123';f.elements.confirm.value='different123';f.requestSubmit()}`);
 await until("!!document.querySelector('.form-error')");
 await evaluate("document.querySelector('[name=confirm]').value='password123';document.querySelector('.auth-form').requestSubmit()");
 await until("!!document.querySelector('.auth-confirm')");
 await navigate('/login');await click('.password-wrap button');
 assert.equal(await evaluate("document.querySelector('[name=password]').type"),'text');
 await click('.form-options button');await until("document.querySelector('.auth-content h1').textContent==='A fresh beginning.'");
 await navigate('/transactions');await select('.table-toolbar select','Cancelled');await until("!!document.querySelector('.empty-state')");
 await select('.table-toolbar select','Completed');await until("document.querySelectorAll('.transaction-card').length===1");await click('.transaction-card>.text-link');await until("!!document.querySelector('.transaction-detail')");
 await click('.assistant-launcher');await until("!!document.querySelector('.assistant-panel')");
 await evaluate(`{const f=document.querySelector('#assistant-message');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(f,'Show me pets');f.dispatchEvent(new Event('input',{bubbles:true}))}`);
 await until("!document.querySelector('.assistant-panel form button').disabled");await evaluate("document.querySelector('.assistant-panel form').requestSubmit()");await until("document.querySelectorAll('.chat-message').length===3");
 await click('.clear-chat');await until("document.querySelectorAll('.chat-message').length===1");await click('.assistant-panel header button');
 await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await navigate('/');assert.equal(await evaluate("getComputedStyle(document.querySelector('.page-transition')).animationName"),'none');await call('Emulation.setEmulatedMedia',{features:[]});
 for(const width of [390,760,1280]){
  await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<761});
  for(const path of ['/','/pets','/pets/milo','/shop','/shop/bowl','/services','/about','/contact','/login','/signup','/account','/transactions','/privacy','/terms']){await navigate(path);assert.equal(await evaluate('document.documentElement.scrollWidth<=window.innerWidth'),true,`Horizontal overflow at ${width}px on ${path}`)}
 }
 assert.deepEqual(errors,[],'No runtime or React errors');
 console.log('Passed: age filters, enquiry reset, sorting, saved bag, quantities, Escape, mobile menu, contact validation, auth validation, transaction states, demo assistant, reduced motion, and 42 responsive page checks.');
}finally{
 if(previousBag!==undefined)await evaluate(previousBag===null?"localStorage.removeItem('paw-and-pine:cart')":`localStorage.setItem('paw-and-pine:cart',${JSON.stringify(previousBag)})`);
 await call('Emulation.clearDeviceMetricsOverride');await navigate('/');ws.close();
}
