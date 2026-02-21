    function abrirConvite(){
    document.getElementById("capa").style.transform="translateY(-100%)";
    document.getElementById("convite").style.opacity="1";
    document.getElementById("musica").play();
    }

    function confirmar(){
    window.open("https://wa.me/5598991697226?text=Confirmo presença na sua resenha 27 razões pra brindar 🥂🔥");
    }

    /* PARTÍCULAS DOURADAS */
    const canvas = document.getElementById("particulas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particulas = [];

    for (let i = 0; i < 150; i++) {
    particulas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        speed: Math.random() * 1 + 0.5,
        opacity: Math.random(),
        brilho: Math.random() * 0.05
    });
    }

    function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particulas.length; i++) {
        let p = particulas[i];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        // efeito brilho
        ctx.shadowColor = "gold";
        ctx.shadowBlur = 15;

        ctx.fillStyle = `rgba(255, 215, 0, ${p.opacity})`;
        ctx.fill();

        atualizar(p);
    }
    }

    function atualizar(p) {
    p.y += p.speed;
    p.opacity += p.brilho;

    if (p.opacity <= 0 || p.opacity >= 1) {
        p.brilho = -p.brilho;
    }

    if (p.y > canvas.height) {
        p.y = 0;
        p.x = Math.random() * canvas.width;
    }
    }

    function animar() {
    desenhar();
    requestAnimationFrame(animar);
    }

    animar();