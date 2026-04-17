// =========================================================
// 1. AS LISTAS DE DADOS (JSON)
// =========================================================
let dadosPerfil = {
    nome: "Yuri Gonçalves",
    subtitulo: "Desenvolvedor de Software Multiplataforma",
    foto: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/img/yuri.png",
    sobre: "Sou Yuri Gonçalves de Souza, estudante de Desenvolvimento de Software Multiplataforma na Fatec São José dos Campos. Entusiasta de tecnologia e hardware, busco aplicar meus conhecimentos em análise de dados e desenvolvimento web para criar soluções eficientes. Atualmente, estou focado em conquistar minha primeira oportunidade profissional na área da computação.",
    formacao: "• Técnico em Desenvolvimento de Sistemas - Etec São José dos Campos (02/2024 até 07/2025)\n• Curso Superior em Desenvolvimento de Software Multiplataforma - FATEC São José dos Campos (Em andamento: 08/2025 até 07/2028)",
    contato: "yurigoncalvesds@gmail.com" 
};

let listaStacks = [
    // Hard skill:
    { id: 1, nome: "Python", icone: "devicon-python-plain", descricao: "Análise de dados e backend com Flask." },
    { id: 2, nome: "MySQL", icone: "devicon-mysql-plain", descricao: "Modelagem e gerenciamento de bancos de dados." },
    { id: 3, nome: "HTML5", icone: "devicon-html5-plain", descricao: "Estruturas web semânticas e acessíveis." },
    { id: 4, nome: "CSS3", icone: "devicon-css3-plain", descricao: "Design responsivo e animações modernas." },
    { id: 1773693304695, nome: "JavaScript", icone: "devicon-javascript-plain", descricao: "Cria interatividade e animações em páginas web." },
    // Soft skill:
    { id: 5, nome: "Trabalho em Equipe", icone: "devicon-github-original", descricao: "Experiência atuando com metodologias ágeis (Scrum) e gestão de projetos." }
];

let listaProjetos = [
    {
        id: 1,
        titulo: "Análise de Dados",
        resumo: "Visualização de dados demográficos de São José dos Campos.",
        imagem: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/img/codewave.png",
        tags: ["Python", "Flask", "Pandas"],
        link: "https://github.com/guilhermefpo/CodeWave",
        descricaoCompleta: "Projeto CodeWave (API DSM Fatec SJC): Na primeira sprint, desenvolvi tabelas visuais com dados do IBGE e SidraPy usando Python (Pandas/Flask) no Google Colab, além de produzir o vídeo do MVP. Na segunda sprint, integrei as tabelas e o mapa dinâmico ao site, realizei a estilização da interface (UI/UX), atualizei a documentação no GitHub e gravei a demonstração das funcionalidades interativas. Na terceira sprint, criei as páginas Sobre e Review (com sistema de feedback), finalizei a organização do backlog no GitHub e produzi o vídeo de apresentação do produto finalizado."
    },
    {
        id: 1776187256267,
        titulo: "Cadastro de Normas Técnicas Aeronáuticas",
        resumo: "Consiste em desenvolver uma plataforma web estruturada para centralizar, organizar e correlacionar requisitos normativos aeronáuticos.",
        imagem: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/img/api2.png",
        tags: ["React", "TypeScript", "Node", "Prisma", "MySQL"],
        link: "https://github.com/Giommn/CodeWave-2DSM-API",
        descricaoCompleta: "Projeto em desenvolvimento.\n\n1° Sprint:\nResponsável por criação do frontend para funcionalidade de adição de requisitos das normas e tela inicial, exibida ao usuário após o login. Também responsável pela criação do Middleware para validar o login dos usuários.\n\n2° Sprint\n3° Sprint"
    }
];

let listaCursos = [
    {
        id: 1,
        titulo: "Escola de Inovadores",
        resumo: "Transformar ideias em modelos de negócios, abrangendo conceitos de startup, pitch e validação de produto.",
        imagem: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/img/imagem_escola.png",
        tags: ["Certificado"],
        descricaoCompleta: "Curso focado em transformar ideias em modelos de negócios, abrangendo conceitos de startup, pitch e validação de produto.",
        pdfLink: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/arquivos/CERTIFICADO_-_2025-2.pdf"
    },
    {
        id: 1773691741946,
        titulo: "Introdução ao Scrum",
        resumo: "Introdução aos conceitos e práticas do Scrum, uma metodologia ágil para gerenciamento de projetos de software.",
        imagem: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/img/imagem_scrum.png",
        tags: ["Certificado"],
        descricaoCompleta: "Introdução aos conceitos e práticas do Scrum, uma metodologia ágil para gerenciamento de projetos de software.",
        pdfLink: "https://portfolio-ten-kappa-xnx9la2ft8.vercel.app/arquivos/14502219_certificado_Fgv.pdf"
    }
];

// =========================================================
// 2. O MOTOR DE RENDERIZAÇÃO
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    atualizarSaudacao();
    renderizarTudo(); 
});

function atualizarSaudacao() {
    // REQUISITO DE JS: Estrutura de Decisão (if/else)
    const horaAtual = new Date().getHours();
    const textoSaudacao = document.getElementById('greeting-text');
    const gifSaudacao = document.getElementById('greeting-gif');

    if (!textoSaudacao || !gifSaudacao) return;

    if (horaAtual >= 5 && horaAtual < 12) {
        textoSaudacao.innerText = "Bom dia!";
        gifSaudacao.src = "img/gifs/morning.gif"; 
    } else if (horaAtual >= 12 && horaAtual < 18) {
        textoSaudacao.innerText = "Boa tarde!";
        gifSaudacao.src = "img/gifs/morning.gif";
    } else {
        textoSaudacao.innerText = "Boa noite!";
        gifSaudacao.src = "img/gifs/good-night.gif";
    }
}

function renderizarTudo() {
   
    document.getElementById('edit-nome').innerText = dadosPerfil.nome;
    document.getElementById('edit-subtitulo').innerText = dadosPerfil.subtitulo;
    document.getElementById('edit-foto').src = dadosPerfil.foto;
    document.getElementById('edit-sobre').innerText = dadosPerfil.sobre;
    document.getElementById('edit-formacao').innerText = dadosPerfil.formacao;
    document.getElementById('edit-contato').innerText = dadosPerfil.contato;

    // REQUISITO DE JS: Comando de Repetição (forEach / Loop)
    const containerStacks = document.getElementById('container-stacks');
    containerStacks.innerHTML = '';
    listaStacks.forEach(stack => {
        containerStacks.innerHTML += `
            <div class="col-md-4 col-lg-3 stack-item" data-id="${stack.id}">
                <div class="card-tech" onclick="toggleCard(this)">
                    <button class="btn-delete-item" style="display:none;" onclick="deletarStack(${stack.id}, event)">X</button>
                    <div class="card-content">
                        <i class="${stack.icone} colored"></i>
                        <h3 class="stack-nome">${stack.nome}</h3>
                    </div>
                    <div class="card-description">
                        <h3 class="stack-nome">${stack.nome}</h3>
                        <p class="stack-desc">${stack.descricao}</p>
                    </div>
                </div>
            </div>
        `;
    });

    const containerProjetos = document.getElementById('container-projetos');
    const containerCursos = document.getElementById('container-cursos');
    const containerModais = document.getElementById('container-modais');
    
    containerProjetos.innerHTML = '';
    containerCursos.innerHTML = '';
    containerModais.innerHTML = '';

    // Repetição Projetos
    listaProjetos.forEach(proj => {
        let tagsHTML = proj.tags.map(tag => `<span class="badge bg-primary">${tag}</span>`).join(' ');
        
        containerProjetos.innerHTML += `
            <div class="col-md-6 col-lg-4 projeto-item" data-id="${proj.id}">
                <div class="projeto-card">
                    <button class="btn-delete-item" style="display:none;" onclick="deletarProjeto(${proj.id}, event)">X</button>
                    <div class="projeto-img-container">
                        <img src="${proj.imagem}" class="projeto-img" id="img-proj-${proj.id}">
                    </div>
                    <div class="projeto-corpo p-4">
                        <h3 class="proj-titulo">${proj.titulo}</h3>
                        <p class="proj-resumo">${proj.resumo}</p>
                        <div class="tags mb-4">
                            ${tagsHTML}
                            <span class="badge bg-success btn-edit-tags ms-1" style="display:none; cursor:pointer;" onclick="editarTags(${proj.id}, 'projeto')">✏️ Editar</span>
                        </div>
                        <div class="d-flex gap-2">
                            <a href="${proj.link}" class="btn btn-projeto proj-link" target="_blank"><i class="devicon-github-original"></i> Link</a>
                            <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalProj-${proj.id}">Descrição</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        containerModais.innerHTML += criarHTMLModal(`modalProj-${proj.id}`, proj.id, "Sobre o Projeto", proj.descricaoCompleta, "projeto-modal-desc", "modal-projeto");
    });

    // Repetição Cursos
    listaCursos.forEach(curso => {
        let tagsHTML = curso.tags.map(tag => `<span class="badge bg-primary">${tag}</span>`).join(' ');
        
        containerCursos.innerHTML += `
            <div class="col-md-6 col-lg-4 curso-item" data-id="${curso.id}">
                <div class="projeto-card">
                    <button class="btn-delete-item" style="display:none;" onclick="deletarCurso(${curso.id}, event)">X</button>
                    <div class="projeto-img-container">
                        <img src="${curso.imagem}" class="projeto-img" id="img-curso-${curso.id}">
                    </div>
                    <div class="projeto-corpo p-4">
                        <h3 class="curso-titulo">${curso.titulo}</h3>
                        <p class="curso-resumo">${curso.resumo}</p>
                        <div class="tags mb-4">
                            ${tagsHTML}
                            <span class="badge bg-success btn-edit-tags ms-1" style="display:none; cursor:pointer;" onclick="editarTags(${curso.id}, 'curso')">✏️ Editar</span>
                        </div>
                        <div class="d-flex gap-2">
                            <a href="${curso.pdfLink || '#'}" class="btn btn-projeto curso-pdf-link" target="_blank" download>📄 PDF</a>
                            <button class="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#modalCurso-${curso.id}">Descrição</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        containerModais.innerHTML += criarHTMLModal(`modalCurso-${curso.id}`, curso.id, "Sobre o Curso", curso.descricaoCompleta, "curso-modal-desc", "modal-curso");
    });
}

// REQUISITO DE JS: Funções
function criarHTMLModal(idModal, idItem, titulo, descricao, classeDescricao, classeDoModal) {
    return `
        <div class="modal fade ${classeDoModal}" id="${idModal}" data-id="${idItem}" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content" style="background-color: var(--fundo); border: 2px solid var(--cor-principal);">
                    <div class="modal-header border-0">
                        <h5 class="modal-title" style="color: var(--cor-principal); font-weight: bold;">${titulo}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <p class="${classeDescricao}">${descricao}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function toggleCard(element) {
    const alvo = window.event ? window.event.target : null;
    if (alvo && alvo.isContentEditable) return; 

    const todos = document.querySelectorAll('.card-tech');
    todos.forEach(c => { if (c !== element) c.classList.remove('active'); });
    element.classList.toggle('active');
}

// =========================================================
// 3. MODO DESENVOLVEDOR E EDIÇÃO LOCAL
// =========================================================
function verificarSenha() {
    const campoSenha = document.getElementById("senhaAdmin");
    const senhaDigitada = campoSenha.value;
    
    // REQUISITO DE JS: Estrutura de Decisão na validação do formulário
    if (senhaDigitada === "") {
        alert("O campo de senha não pode estar vazio.");
        return;
    }

    if (senhaDigitada === "dsm") { // Senha fixa local
        const modalEl = document.getElementById('modalAdmin');
        const modalObj = bootstrap.Modal.getInstance(modalEl) || bootstrap.Modal.getOrCreateInstance(modalEl);
        if (modalObj) modalObj.hide();
        
        campoSenha.value = ""; 
        ativarModoEdicao();
    } else {
        alert("Senha incorreta!");
        campoSenha.value = ""; 
    }
}

function ativarModoEdicao() {
    document.getElementById("btnSalvarGeral").style.display = "block";
    document.getElementById("btn-add-stack").style.display = "block";
    document.getElementById("btn-add-projeto").style.display = "block";
    document.getElementById("btn-add-curso").style.display = "block";

    const seletoresTexto = [
        '.perfil-editavel', '.stack-nome', '.stack-desc', 
        '.proj-titulo', '.proj-resumo', '.projeto-modal-desc',
        '.curso-titulo', '.curso-resumo', '.curso-modal-desc'
    ];
    
    seletoresTexto.forEach(seletor => {
        document.querySelectorAll(seletor).forEach(el => {
            el.setAttribute("contenteditable", "true");
            el.classList.add("is-editing");
        });
    });

    document.querySelectorAll('.btn-delete-item').forEach(btn => btn.style.display = 'block');
    document.querySelectorAll('.btn-edit-tags').forEach(btn => btn.style.display = 'inline-block');

    document.getElementById('edit-foto').onclick = (e) => editarImagemElemento(e.target);
    document.getElementById('edit-foto').classList.add("img-editing");
    
    document.querySelectorAll('.projeto-img').forEach(img => {
        img.classList.add('img-editing');
        img.onclick = () => editarImagemElemento(img);
    });

    document.querySelectorAll('.proj-link').forEach(btn => {
        btn.classList.add('is-editing');
        btn.onclick = (e) => {
            e.preventDefault(); 
            const novoLink = prompt("Novo link para o botão do projeto:", btn.href);
            if (novoLink) btn.href = novoLink;
        };
    });

    document.querySelectorAll('.curso-pdf-link').forEach(btn => {
        btn.classList.add('is-editing');
        btn.onclick = (e) => {
            e.preventDefault(); 
            const novoLink = prompt("Cole o link (URL) ou o caminho do arquivo PDF do certificado:", btn.href);
            if (novoLink) btn.href = novoLink;
        };
    });
}

function editarTags(id, tipo) {
    extrairDadosDaTela(); 
    const listaAlvo = tipo === 'projeto' ? listaProjetos : listaCursos;
    const item = listaAlvo.find(p => p.id === id);
    
    const textoTags = prompt("Digite as tags separadas por vírgula (ex: HTML, CSS):", item.tags.join(", "));
    if(textoTags !== null) {
        item.tags = textoTags.split(",").map(t => t.trim()).filter(t => t !== "");
        renderizarTudo();
        ativarModoEdicao();
    }
}

function editarImagemElemento(imgElement) {
    const novaURL = prompt("URL ou caminho da nova imagem (ex: img/minha_foto.png):", imgElement.src);
    if(novaURL) imgElement.src = novaURL;
}

function adicionarStack() {
    extrairDadosDaTela();
    const nome = prompt("Nome da Competência:");
    if(!nome) return;
    listaStacks.push({
        id: Date.now(),
        nome: nome,
        icone: prompt("Classe do ícone DevIcon (ou outro):", "devicon-javascript-plain"),
        descricao: "Descrição curta..."
    });
    renderizarTudo();
    ativarModoEdicao();
}

function deletarStack(id, event) {
    event.stopPropagation();
    if(confirm("Excluir esta competência?")) {
        extrairDadosDaTela();
        listaStacks = listaStacks.filter(s => s.id !== id);
        renderizarTudo();
        ativarModoEdicao();
    }
}

function adicionarProjeto() {
    extrairDadosDaTela();
    listaProjetos.push({
        id: Date.now(),
        titulo: prompt("Nome do Projeto:", "Novo Projeto") || "Novo Projeto",
        resumo: "Resumo curto...",
        imagem: "img/placeholder.png",
        tags: ["NovaTag"],
        link: "#",
        descricaoCompleta: "Descrição completa do projeto aqui..."
    });
    renderizarTudo();
    ativarModoEdicao();
}

function deletarProjeto(id, event) {
    event.stopPropagation();
    if(confirm("Excluir este projeto?")) {
        extrairDadosDaTela();
        listaProjetos = listaProjetos.filter(p => p.id !== id);
        renderizarTudo();
        ativarModoEdicao();
    }
}

function adicionarCurso() {
    extrairDadosDaTela();
    listaCursos.push({
        id: Date.now(),
        titulo: prompt("Nome do Curso:", "Novo Curso") || "Novo Curso",
        resumo: "Resumo curto do curso...",
        imagem: "img/placeholder.png",
        tags: ["Certificado"],
        descricaoCompleta: "Detalhes do curso, carga horária e conhecimentos adquiridos aqui...",
        pdfLink: "#"
    });
    renderizarTudo();
    ativarModoEdicao();
}

function deletarCurso(id, event) {
    event.stopPropagation();
    if(confirm("Excluir este curso?")) {
        extrairDadosDaTela();
        listaCursos = listaCursos.filter(c => c.id !== id);
        renderizarTudo();
        ativarModoEdicao();
    }
}

function extrairDadosDaTela() {
    // Mesma lógica de antes, varre os inputs editáveis
    dadosPerfil.nome = document.getElementById('edit-nome').innerText;
    dadosPerfil.subtitulo = document.getElementById('edit-subtitulo').innerText;
    dadosPerfil.foto = document.getElementById('edit-foto').src;
    dadosPerfil.sobre = document.getElementById('edit-sobre').innerText;
    dadosPerfil.formacao = document.getElementById('edit-formacao').innerText;
    dadosPerfil.contato = document.getElementById('edit-contato').innerText;

    document.querySelectorAll('.stack-item').forEach(el => {
        const id = parseInt(el.getAttribute('data-id'));
        const stack = listaStacks.find(s => s.id === id);
        if(stack) {
            stack.nome = el.querySelector('.stack-nome').innerText;
            stack.descricao = el.querySelector('.stack-desc').innerText;
        }
    });

    document.querySelectorAll('.projeto-item').forEach(el => {
        const id = parseInt(el.getAttribute('data-id'));
        const proj = listaProjetos.find(p => p.id === id);
        if(proj) {
            proj.titulo = el.querySelector('.proj-titulo').innerText;
            proj.resumo = el.querySelector('.proj-resumo').innerText;
            proj.imagem = el.querySelector('.projeto-img').src;
            proj.link = el.querySelector('.proj-link').href;
        }
    });

    document.querySelectorAll('.curso-item').forEach(el => {
        const id = parseInt(el.getAttribute('data-id'));
        const curso = listaCursos.find(c => c.id === id);
        if(curso) {
            curso.titulo = el.querySelector('.curso-titulo').innerText;
            curso.resumo = el.querySelector('.curso-resumo').innerText;
            curso.imagem = el.querySelector('.projeto-img').src;
            curso.pdfLink = el.querySelector('.curso-pdf-link').href; 
        }
    });

    document.querySelectorAll('.modal-projeto, .modal-curso').forEach(el => {
        const id = parseInt(el.getAttribute('data-id'));
        const isProjeto = el.classList.contains('modal-projeto');
        
        if (isProjeto) {
            const proj = listaProjetos.find(p => p.id === id);
            if(proj) proj.descricaoCompleta = el.querySelector('.projeto-modal-desc').innerText;
        } else {
            const curso = listaCursos.find(c => c.id === id);
            if(curso) curso.descricaoCompleta = el.querySelector('.curso-modal-desc').innerText;
        }
    });
}

function salvarAlteracoes() {
    extrairDadosDaTela(); 
    renderizarTudo();
    alert("Alterações aplicadas na tela atual com sucesso! (Lembre-se: como não há banco de dados, ao recarregar a página os dados voltarão ao estado inicial do código).");
    
    
    document.getElementById("btnSalvarGeral").innerText = "💾 Edições Aplicadas";
}