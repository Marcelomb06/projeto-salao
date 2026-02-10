// Modo Escuro/Claro
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const html = document.documentElement;

// Carregar tema salvo
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

// Menu Mobile
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar transparente ao scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 30px var(--shadow-hover)';
    } else {
        navbar.style.boxShadow = '0 2px 20px var(--shadow)';
    }
});

// Botão voltar ao topo
const btnTopo = document.getElementById('btnTopo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTopo.classList.add('show');
    } else {
        btnTopo.classList.remove('show');
    }
});

btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Definir data mínima no input de data (hoje)
const dataInput = document.getElementById('data');
const hoje = new Date().toISOString().split('T')[0];
dataInput.setAttribute('min', hoje);

// Máscara de telefone
const telefoneInput = document.getElementById('telefone');
telefoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    }
    e.target.value = value;
});

// Sistema de Agendamento com persistência garantida
const agendamentoForm = document.getElementById('agendamentoForm');
const modal = document.getElementById('modalConfirmacao');
const modalClose = document.getElementById('modalClose');
const modalMensagem = document.getElementById('modalMensagem');

// Carregar agendamentos do localStorage com backup
function getAgendamentos() {
    try {
        const agendamentos = localStorage.getItem('agendamentos');
        return agendamentos ? JSON.parse(agendamentos) : [];
    } catch (error) {
        console.error('Erro ao carregar agendamentos:', error);
        return [];
    }
}

// Salvar agendamentos no localStorage com verificação
function salvarAgendamentos(agendamentos) {
    try {
        localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
        // Verificar se foi salvo corretamente
        const verificacao = localStorage.getItem('agendamentos');
        if (!verificacao) {
            throw new Error('Falha ao salvar agendamentos');
        }
        return true;
    } catch (error) {
        console.error('Erro ao salvar agendamentos:', error);
        alert('Erro ao salvar agendamento. Por favor, tente novamente.');
        return false;
    }
}

// Submeter formulário de agendamento
agendamentoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const agendamento = {
        id: Date.now(),
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value,
        servico: document.getElementById('servico').value,
        profissional: document.getElementById('profissional').value,
        data: document.getElementById('data').value,
        horario: document.getElementById('horario').value,
        status: 'pendente',
        dataCriacao: new Date().toLocaleString('pt-BR')
    };

    // Verificar se horário já está ocupado
    const agendamentos = getAgendamentos();
    const horarioOcupado = agendamentos.some(a => 
        a.data === agendamento.data && 
        a.horario === agendamento.horario && 
        a.profissional === agendamento.profissional &&
        a.status !== 'cancelado'
    );

    if (horarioOcupado) {
        alert('Este horário já está ocupado. Por favor, escolha outro horário.');
        return;
    }

    // Salvar agendamento com confirmação
    agendamentos.push(agendamento);
    const salvou = salvarAgendamentos(agendamentos);
    
    if (!salvou) {
        return; // Não continuar se não salvou
    }

    // Formatar data para exibição
    const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR');

    // Mostrar modal de confirmação
    modalMensagem.innerHTML = `
        <strong>Nome:</strong> ${agendamento.nome}<br>
        <strong>Serviço:</strong> ${agendamento.servico}<br>
        <strong>Profissional:</strong> ${agendamento.profissional}<br>
        <strong>Data:</strong> ${dataFormatada}<br>
        <strong>Horário:</strong> ${agendamento.horario}
    `;
    modal.classList.add('show');

    // Limpar formulário
    agendamentoForm.reset();

    // Atualizar lista de agendamentos se estiver na página admin
    carregarAgendamentos();
});

// Fechar modal
function fecharModal() {
    modal.classList.remove('show');
}

modalClose.addEventListener('click', fecharModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        fecharModal();
    }
});

// Painel Admin - Carregar agendamentos
function carregarAgendamentos() {
    const listaAgendamentos = document.getElementById('listaAgendamentos');
    const agendamentos = getAgendamentos();

    if (agendamentos.length === 0) {
        listaAgendamentos.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 2rem;">Nenhum agendamento encontrado.</p>';
        return;
    }

    // Ordenar por data e horário
    agendamentos.sort((a, b) => {
        const dataA = new Date(a.data + ' ' + a.horario);
        const dataB = new Date(b.data + ' ' + b.horario);
        return dataB - dataA;
    });

    listaAgendamentos.innerHTML = agendamentos.map(agendamento => {
        const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR');
        const statusClass = agendamento.status === 'concluido' ? 'agendamento-concluido' : '';
        const statusTexto = agendamento.status === 'concluido' ? '✅ Concluído' : 
                           agendamento.status === 'cancelado' ? '❌ Cancelado' : '⏳ Pendente';

        return `
            <div class="agendamento-item ${statusClass}">
                <div class="agendamento-info">
                    <h4>${agendamento.nome}</h4>
                    <p><strong>Serviço:</strong> ${agendamento.servico}</p>
                    <p><strong>Profissional:</strong> ${agendamento.profissional}</p>
                    <p><strong>Data:</strong> ${dataFormatada} às ${agendamento.horario}</p>
                    <p><strong>Telefone:</strong> ${agendamento.telefone}</p>
                    <p><strong>E-mail:</strong> ${agendamento.email}</p>
                    <p><strong>Status:</strong> ${statusTexto}</p>
                </div>
                <div class="agendamento-acoes">
                    ${agendamento.status === 'pendente' ? `
                        <button class="btn btn-success btn-small" onclick="concluirAgendamento(${agendamento.id})">
                            ✓ Concluir
                        </button>
                    ` : ''}
                    ${agendamento.status !== 'cancelado' ? `
                        <button class="btn btn-danger btn-small" onclick="excluirAgendamento(${agendamento.id})">
                            ✕ Excluir
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// Concluir agendamento
function concluirAgendamento(id) {
    const agendamentos = getAgendamentos();
    const index = agendamentos.findIndex(a => a.id === id);
    
    if (index !== -1) {
        agendamentos[index].status = 'concluido';
        if (salvarAgendamentos(agendamentos)) {
            carregarAgendamentos();
        }
    }
}

// Excluir agendamento
function excluirAgendamento(id) {
    if (confirm('Tem certeza que deseja excluir este agendamento?')) {
        const agendamentos = getAgendamentos();
        const index = agendamentos.findIndex(a => a.id === id);
        
        if (index !== -1) {
            agendamentos[index].status = 'cancelado';
            if (salvarAgendamentos(agendamentos)) {
                carregarAgendamentos();
            }
        }
    }
}

// Carregar agendamentos ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarAgendamentos();
});

// Animação de entrada dos elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar cards de serviços e contato
document.querySelectorAll('.servico-card, .contato-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});
