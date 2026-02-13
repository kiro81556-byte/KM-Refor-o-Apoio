// Preloader - Tela de Carregamento
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    
    // Aguardar um mínimo de 1 segundo para mostrar o preloader
    setTimeout(function() {
        preloader.classList.add('fade-out');
        
        // Remover o preloader do DOM após a animação
        setTimeout(function() {
            preloader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Atualizar status automaticamente (Aberto/Fechado)
function atualizarStatus() {
    const agora = new Date();
    const dia = agora.getDay(); // 0=Dom, 1=Seg, 2=Ter, 3=Qua, 4=Qui, 5=Sex, 6=Sáb
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const horaAtual = hora + minutos / 60;

    // Terça(2) a Sexta(5): 15h às 18h
    const aberto = (dia >= 2 && dia <= 5) && (horaAtual >= 15 && horaAtual < 18);

    // Atualizar status no header
    const statusElement = document.getElementById('status');
    if (statusElement) {
        if (aberto) {
            statusElement.textContent = 'ABERTO';
            statusElement.className = 'status aberto';
        } else {
            statusElement.textContent = 'FECHADO';
            statusElement.className = 'status fechado';
        }
    }

    // Atualizar status detalhado na seção de horários
    const statusDetalhado = document.getElementById('status-detalhado');
    if (statusDetalhado) {
        if (aberto) {
            statusDetalhado.innerHTML = '🟢 <strong>ABERTO AGORA</strong><br>Estamos atendendo!';
            statusDetalhado.style.background = '#C8E6C9';
            statusDetalhado.style.color = '#2E7D32';
        } else {
            let proximoDia = '';
            if (dia === 0 || dia === 1) { // Domingo ou Segunda
                proximoDia = 'terça-feira às 15:00';
            } else if (dia === 6) { // Sábado
                proximoDia = 'terça-feira às 15:00';
            } else if (dia >= 2 && dia <= 5) { // Terça a Sexta
                if (horaAtual < 15) {
                    proximoDia = 'hoje às 15:00';
                } else {
                    if (dia === 5) { // Sexta após 18h
                        proximoDia = 'terça-feira às 15:00';
                    } else {
                        proximoDia = 'amanhã às 15:00';
                    }
                }
            }
            
            statusDetalhado.innerHTML = `🔴 <strong>FECHADO</strong><br>Abrimos ${proximoDia}`;
            statusDetalhado.style.background = '#FFCDD2';
            statusDetalhado.style.color = '#C62828';
        }
    }
}

// Executar imediatamente e atualizar a cada minuto
atualizarStatus();
setInterval(atualizarStatus, 60000);

// Toggle menu mobile
function toggleMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// Abrir WhatsApp
function abrirWhatsApp(mensagem = '') {
    const telefone = '5592984697140'; // Formato internacional sem espaços
    let texto = mensagem || 'Olá! Gostaria de saber mais sobre as aulas de reforço.';
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
    return false;
}

// Modal de Agendamento
function abrirModalAgendamento() {
    const modal = document.getElementById('modalAgendamento');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function fecharModalAgendamento() {
    const modal = document.getElementById('modalAgendamento');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('modalAgendamento');
    if (event.target === modal) {
        fecharModalAgendamento();
    }
}

// Enviar agendamento para WhatsApp
function enviarAgendamento(event) {
    event.preventDefault();
    
    const nomeAluno = document.getElementById('nomeAluno').value;
    const serieAno = document.getElementById('serieAno').value;
    const diaPreferencia = document.getElementById('diaPreferencia').value;
    
    const mensagem = `Quero agendar uma aula experimental

📚 *Dados do Aluno:*
Nome: ${nomeAluno}
Série/Ano: ${serieAno}
Dia de Preferência: ${diaPreferencia}

Aguardo contato para confirmar horário disponível.`;
    
    // Fechar modal
    fecharModalAgendamento();
    
    // Limpar formulário
    document.getElementById('formAgendamento').reset();
    
    // Abrir WhatsApp com a mensagem
    abrirWhatsApp(mensagem);
}

// Enviar formulário de contato
function enviarFormulario(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nomeContato').value;
    const email = document.getElementById('emailContato').value;
    const telefone = document.getElementById('telefoneContato').value;
    const mensagem = document.getElementById('mensagemContato').value;
    
    const mensagemWhatsApp = `📧 *Contato via Site*

Nome: ${nome}
E-mail: ${email}
Telefone: ${telefone}

Mensagem:
${mensagem}`;
    
    // Limpar formulário
    document.getElementById('formContato').reset();
    
    // Abrir WhatsApp com a mensagem
    abrirWhatsApp(mensagemWhatsApp);
}

// Smooth scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Não aplicar smooth scroll para links que abrem modal ou WhatsApp
        if (href === '#' || this.onclick) {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Fechar menu mobile se estiver aberto
            const nav = document.querySelector('.nav');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        }
    });
});

// Animação de entrada dos elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação aos cards e seções
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.card, .depoimento, .sobre-content, .servicos-list');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Chatbot
let chatbotAberto = false;

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const badge = document.querySelector('.chatbot-badge');
    chatbotAberto = !chatbotAberto;
    
    if (chatbotAberto) {
        chatbot.classList.add('active');
        if (badge) badge.style.display = 'none';
        atualizarStatusChatbot();
    } else {
        chatbot.classList.remove('active');
    }
}

function fecharChatbot() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.remove('active');
    chatbotAberto = false;
}

function atualizarStatusChatbot() {
    const agora = new Date();
    const dia = agora.getDay();
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const horaAtual = hora + minutos / 60;
    
    const aberto = (dia >= 2 && dia <= 5) && (horaAtual >= 15 && horaAtual < 18);
    const statusElement = document.getElementById('chatbotStatus');
    
    if (statusElement) {
        statusElement.textContent = aberto ? 'Online - Disponível agora!' : 'Offline - Retornamos em breve';
    }
}

function adicionarMensagem(texto, isBot = true) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isBot ? 'bot-message' : 'user-message'}`;
    
    const p = document.createElement('p');
    p.textContent = texto;
    messageDiv.appendChild(p);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function enviarResposta(pergunta) {
    adicionarMensagem(pergunta, false);
    
    // Simular digitação
    setTimeout(() => {
        let resposta = '';
        
        switch(pergunta) {
            case 'Quero agendar uma aula':
                resposta = 'Ótimo! Vou te redirecionar para o WhatsApp onde podemos agendar sua aula experimental. Um momento...';
                setTimeout(() => {
                    abrirModalAgendamento();
                    fecharChatbot();
                }, 2000);
                break;
                
            case 'Quais disciplinas vocês oferecem?':
                resposta = 'Oferecemos reforço em: Matemática, Português, Física, Química, Biologia, História, Geografia e Inglês. Para Ensino Fundamental II e Ensino Médio. Qual disciplina você precisa?';
                break;
                
            case 'Qual o valor das aulas?':
                resposta = 'Para informações sobre valores e pacotes, entre em contato pelo WhatsApp. Clique no botão verde ao lado para falar diretamente conosco! 💚';
                break;
                
            case 'Falar com o professor':
                resposta = 'Vou te conectar com o professor pelo WhatsApp agora mesmo!';
                setTimeout(() => {
                    abrirWhatsApp('Olá! Vim do site e gostaria de falar com o professor.');
                    fecharChatbot();
                }, 1500);
                break;
                
            default:
                resposta = 'Obrigado pela mensagem! Para melhor atendê-lo, vou te redirecionar para o WhatsApp onde o professor poderá responder suas dúvidas.';
                setTimeout(() => {
                    abrirWhatsApp(pergunta);
                    fecharChatbot();
                }, 2000);
        }
        
        adicionarMensagem(resposta, true);
    }, 800);
}

function enviarMensagemChatbot() {
    const input = document.getElementById('chatbotInput');
    const mensagem = input.value.trim();
    
    if (mensagem) {
        enviarResposta(mensagem);
        input.value = '';
    }
}

function handleChatbotEnter(event) {
    if (event.key === 'Enter') {
        enviarMensagemChatbot();
    }
}

// Mostrar badge do chatbot após alguns segundos
setTimeout(() => {
    const badge = document.querySelector('.chatbot-badge');
    if (badge && !chatbotAberto) {
        badge.style.display = 'flex';
    }
}, 3000);
