const messages = [
"Hay personas que llegan sin hacer ruido y, poco a poco, convierten cualquier día normal en uno especial. Tú tienes esa magia. ♡",
"Si pudiera regalarte algo, sería la oportunidad de verte a través de mis ojos, para que entendieras lo maravillosa que eres.",
"Que la vida te regale tantos motivos para sonreír como flores tiene este jardín. 🌸",
"No necesitas hacer nada extraordinario para ser especial; tu forma de ser ya tiene algo único.",
"Así como florecen los cerezos, deseo que cada día florezcan en tu vida nuevas alegrías.",
"Tu sonrisa tiene esa bonita costumbre de hacer que todo parezca un poquito mejor.",
"Las margaritas alegran los campos y algunas personas alegran los días. Tú eres de esas personas. 🌼",
"Espero que nunca te falten razones para sonreír, sueños por cumplir y personas que te valoren.",
"Hay detalles pequeños que se quedan en el corazón; a veces, una conversación contigo es uno de ellos.",
"Que hoy te pase algo bonito, de esas cosas sencillas que terminan convirtiéndose en recuerdos especiales.",
"Si cada pensamiento bonito fuera una flor, ya tendría un jardín entero dedicado a ti.",
"Tu presencia es como la primavera: llega y hace que todo tenga más color.",
"Recuerda que mereces cariño sincero, tranquilidad y días llenos de cosas bonitas.",
"Me gusta pensar que el mundo tiene flores tan bonitas como las margaritas y personas tan especiales como tú.",
"Que tus preocupaciones sean pequeñas y tus motivos para ser feliz sean infinitos. ♡"
];
const phrases = [
"Tu sonrisa es una de mis formas favoritas de ver el mundo.",
"Que nunca se apague esa luz tan bonita que llevas dentro.",
"Eres una casualidad bonita que la vida puso en el camino.",
"Hay días que mejoran simplemente con un mensaje tuyo.",
"Florece a tu ritmo; las cosas bonitas no tienen prisa.",
"Tu forma de ser hace que los pequeños momentos valgan mucho.",
"Si la ternura tuviera forma de flor, sería una margarita.",
"Que siempre encuentres un motivo para volver a sonreír.",
"Algunas personas son como la primavera: llenan todo de vida.",
"Lo bonito de conocerte es que siempre queda algo nuevo por descubrir.",
"Hoy es un buen día para recordarte lo valiosa que eres.",
"Tu felicidad también merece ser una prioridad.",
"Que la vida te sorprenda con cosas tan lindas como tu corazón.",
"Los mejores detalles no siempre se envuelven; a veces se dicen.",
"Qué bonito coincidir con alguien que transmite tanta alegría.",
"Cada flor tiene su tiempo para abrirse, y cada persona su manera de brillar.",
"Que nunca te falten abrazos sinceros y palabras que te hagan bien.",
"Hay miradas que transmiten paz y sonrisas que iluminan.",
"Gracias por ser una personita que hace más bonitos algunos días.",
"Que tus sueños florezcan más fuerte que cualquier miedo."
];
const $ = id => document.getElementById(id);
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function showMessage(){ $('messageText').textContent=pick(messages); $('copyStatus').textContent=''; }
$('newMessage').addEventListener('click',showMessage);
$('surpriseBtn').addEventListener('click',()=>{showMessage();document.querySelector('[data-section="mensajes"]').click()});
$('dailyMessage').textContent=pick(messages);
$('copyMessage').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('messageText').textContent);$('copyStatus').textContent='¡Mensaje copiado! ♡'}catch(e){$('copyStatus').textContent='Selecciona y copia el mensaje.'}});
$('quoteGrid').innerHTML=phrases.map((p,i)=>`<article class="quote"><span>${i%2?'🌼':'🌸'}</span>${p}</article>`).join('');
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active'));document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));btn.classList.add('active');$(btn.dataset.section).classList.add('active');$('sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'})}));
$('menuToggle').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
const petals=document.querySelector('.petals');
function makePetal(){const p=document.createElement('span');p.className='petal';p.textContent=Math.random()>.5?'✿':'❀';p.style.left=Math.random()*100+'%';p.style.fontSize=(12+Math.random()*16)+'px';p.style.animationDuration=(8+Math.random()*8)+'s';petals.appendChild(p);setTimeout(()=>p.remove(),17000)}
setInterval(makePetal,850);
