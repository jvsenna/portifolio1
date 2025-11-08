const toggle = document.querySelector('.dark input');
let oi = document.querySelector('.oi')
let darkmode = document.querySelector('.darkmode')
let dev = document.querySelector('.dev')
let joao = document.querySelector('.joao')
let menu = document.querySelector('.menu')
let dark = document.querySelector('.dark')
let header = document.querySelector('header')
let inicio = document.querySelector('.inicio')
let sobremim = document.querySelector('.sobremim')
let skills = document.querySelector('.skills')
let projetos = document.querySelector('.projetos')
let contato = document.querySelector('.contato')
let p2 = document.querySelector('#p2')
let sobre = document.querySelector('.sobre')
let linha = document.querySelector('.linha')
let mim = document.querySelector('.mim')
let linha2 = document.querySelector('.linha2')
let habilidades = document.querySelector('.habilidades')
let d1 = document.querySelector('.d1')
let d2 = document.querySelector('.d2')
let d3 = document.querySelector('.d3')
let formulario = document.querySelector('.formulario')
let linha4 = document.querySelector('#linha4')
let link = document.querySelector('.link')
let quadro = document.querySelector('#quadro')
let num1 = document.querySelector('.num1')
let h1 = document.querySelector('.h1')
let h2 = document.querySelector('.h2')
let h3 = document.querySelector('.h3')
let h4 = document.querySelector('.h4')
let linha3 = document.querySelector('.linha3')
let projeto = document.querySelector('.projeto')
let direitos = document.querySelector('.direitos')

  toggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
    oi.classList.toggle('dark-mode')
    dev.classList.toggle('dark-mode')
    joao.classList.toggle('dark-mode')
    menu.classList.toggle('dark-mode')
    dark.classList.toggle('dark-mode')
    header.classList.toggle('dark-mode')
    inicio.classList.toggle('dark-mode')
    sobremim.classList.toggle('dark-mode')
    skills.classList.toggle('dark-mode')
    projetos.classList.toggle('dark-mode')
    contato.classList.toggle('dark-mode')
    p2.classList.toggle('dark-mode')
    sobre.classList.toggle('dark-mode')
    linha.classList.toggle('dark-mode')
    mim.classList.toggle('dark-mode')
    linha2.classList.toggle('dark-mode')
    habilidades.classList.toggle('dark-mode')
    d1.classList.toggle('dark-mode')
    d2.classList.toggle('dark-mode')
    d3.classList.toggle('dark-mode')
    formulario.classList.toggle('dark-mode')
    linha4.classList.toggle('dark-mode')
    link.classList.toggle('dark-mode')
    quadro.classList.toggle('dark-mode')
    num1.classList.toggle('dark-mode')
    h1.classList.toggle('dark-mode')
    h2.classList.toggle('dark-mode')
    h3.classList.toggle('dark-mode')
    h4.classList.toggle('dark-mode')
    projeto.classList.toggle('dark-mode')
    linha3.classList.toggle('dark-mode')
    direitos.classList.toggle('dark-mode')
  });



  const canvas = document.getElementById("bg-animation");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let particles = [];
  const colors = ["##ff0000", "#b81414", "#e61919", "#ec5353", "#df0000"];
  
  class Particle {
    constructor(x, y, size, color, velocity) {
      this.x = x;
      this.y = y;
      this.size = size;
      this.color = color;
      this.velocity = velocity;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    update() {
      this.x += this.velocity.x;
      this.y += this.velocity.y;
      if (this.x < 0 || this.x > canvas.width) this.velocity.x *= -1;
      if (this.y < 0 || this.y > canvas.height) this.velocity.y *= -1;
      this.draw();
    }
  }
  
  function initParticles() {
    for (let i = 0; i < 70; i++) {
      const size = Math.random() * 2 + 1;
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const velocity = { x: (Math.random() - 0.5) * 0.7, y: (Math.random() - 0.5) * 0.7 };
      particles.push(new Particle(x, y, size, color, velocity));
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let p of particles) p.update();
    requestAnimationFrame(animate);
  }
  
  initParticles();
  animate();
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
