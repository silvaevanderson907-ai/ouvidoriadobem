// Configuração do destino padrão; ajuste conforme o e-mail oficial de psicologia
const DESTINO_AGENDAMENTO = 'depatamentodepsicologos@gmail.com';

// Monta e dispara o mailto a partir do formulário de agendamento
function initAgendamento() {
	const form = document.getElementById('form-agenda');
	const btn = document.getElementById('btn-agendar');

	function handleSend(event) {
		event?.preventDefault();
		const nome = (document.getElementById('ag-nome')?.value || '').trim();
		const email = (document.getElementById('ag-email')?.value || '').trim();
		const area = (document.getElementById('ag-area')?.value || '').trim();
		const horario = (document.getElementById('ag-horario')?.value || '').trim();
		const urgencia = (document.getElementById('ag-urgencia')?.value || '').trim();
		const crise = (document.getElementById('ag-crise')?.value || '').trim();
		const motivo = (document.getElementById('ag-motivo')?.value || '').trim();
		if (!nome || !email) {
			alert('Preencha nome e e-mail corporativo para enviar o pedido.');
			return;
		}
		const assunto = encodeURIComponent('Agendamento de consulta psicológica');
		const corpo = encodeURIComponent(
			`Nome: ${nome}\nE-mail: ${email}\nÁrea/Squad: ${area || '—'}\nPreferência de horário: ${horario || '—'}\nUrgência: ${urgencia || '—'}\nTipo de crise: ${crise || '—'}\nMotivo: ${motivo || '—'}`
		);
		window.location.href = `mailto:${DESTINO_AGENDAMENTO}?subject=${assunto}&body=${corpo}`;
	}

	btn?.addEventListener('click', handleSend);
	form?.addEventListener('submit', handleSend);
}

document.addEventListener('DOMContentLoaded', initAgendamento);

// Anima elementos educacionais com reveal on-scroll
function initReveal() {
	const items = document.querySelectorAll('.reveal');
	if (!items.length) return;

	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });

	items.forEach((item, index) => {
		item.style.transitionDelay = `${Math.min(index * 60, 320)}ms`;
		observer.observe(item);
	});
}

document.addEventListener('DOMContentLoaded', initReveal);
