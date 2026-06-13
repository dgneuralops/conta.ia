"use client"
import Link from "next/link"
import { ScrollSpy } from "@/components/landing/scroll-spy"

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --sage: #c8d5c8;
    --sage-light: #dce7dc;
    --sage-dark: #a8b8a8;
    --black: #111111;
    --white: #f5f5f0;
    --gray: #888888;
    --gray-light: #cccccc;
  }
  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', system-ui, sans-serif; background: var(--sage-light); color: var(--black); overflow-x: hidden; }

  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 40px;
    background: var(--sage-light);
    border-bottom: 1px solid var(--sage-dark);
  }
  .nav-logo { font-family: 'Space Mono', monospace; font-size: .78rem; font-weight: 700; letter-spacing: .05em; line-height: 1.3; border: 1.5px solid var(--black); padding: 6px 10px; text-transform: uppercase; }
  .nav-logo span { display: block; }
  .nav-center { width: 20px; height: 14px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; }
  .nav-center span { display: block; height: 1.5px; background: var(--black); }
  .nav-right { display: flex; gap: 12px; align-items: center; }
  .btn-ghost { font-family: 'Space Mono', monospace; font-size: .75rem; font-weight: 700; padding: 8px 16px; background: transparent; border: 1.5px solid var(--black); cursor: pointer; text-decoration: none; color: var(--black); letter-spacing: .04em; }
  .btn-solid { font-family: 'Space Mono', monospace; font-size: .75rem; font-weight: 700; padding: 8px 16px; background: var(--black); border: 1.5px solid var(--black); color: var(--white); cursor: pointer; text-decoration: none; letter-spacing: .04em; display: flex; align-items: center; gap: 6px; }

  .hero { padding: 110px 40px 80px; display: grid; grid-template-columns: 200px 1fr; gap: 40px; min-height: 100vh; align-items: start; }
  .hero-sidebar { padding-top: 20px; position: sticky; top: 100px; }
  .sidebar-nav { list-style: none; }
  .sidebar-nav li { display: flex; align-items: center; gap: 10px; padding: 10px 0; font-size: .78rem; color: var(--gray); cursor: pointer; transition: color .25s; }
  .sidebar-nav li.active { color: var(--black); font-weight: 700; }
  .sidebar-nav li::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--gray-light); flex-shrink: 0; transition: background .25s, transform .25s; }
  .sidebar-nav li.active::before { background: var(--black); transform: scale(1.3); }
  .sidebar-line { width: 1px; height: 60px; background: var(--gray-light); margin-left: 3.5px; }
  .hero-title { font-size: clamp(3rem, 6vw, 5.5rem); font-weight: 900; line-height: 1.0; letter-spacing: -.02em; margin-bottom: 32px; }
  .hero-title .slash { font-family: 'Space Mono', monospace; }
  .hero-title .light { font-style: italic; font-weight: 300; }
  .hero-sub-row { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
  .hero-label { font-family: 'Space Mono', monospace; font-size: .7rem; color: var(--gray); margin-bottom: 8px; }
  .hero-desc { font-size: .9rem; line-height: 1.65; color: #444; }
  .hero-desc strong { color: var(--black); }
  .hero-tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag { font-family: 'Space Mono', monospace; font-size: .68rem; padding: 5px 12px; border: 1.5px solid var(--black); background: transparent; letter-spacing: .04em; text-transform: uppercase; }

  .faq-bar { display: flex; align-items: stretch; border-top: 1.5px solid var(--black); border-bottom: 1.5px solid var(--black); }
  .faq-item { flex: 1; padding: 14px 24px; font-size: .82rem; font-weight: 500; border-right: 1.5px solid var(--black); cursor: pointer; display: flex; align-items: center; transition: background .15s; }
  .faq-item:last-child { border-right: none; }
  .faq-item:hover { background: var(--sage); }
  .faq-item.active { background: var(--black); color: var(--white); font-family: 'Space Mono', monospace; font-size: .75rem; flex: 0 0 auto; justify-content: center; text-align: center; min-width: 100px; }

  .services { display: grid; grid-template-columns: 200px 1fr; gap: 0; border-bottom: 1.5px solid var(--black); }
  .services-label { padding: 40px; border-right: 1.5px solid var(--black); }
  .services-label h3 { font-family: 'Space Mono', monospace; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
  .services-label .count { font-family: 'Space Mono', monospace; font-size: .7rem; color: var(--gray); }
  .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
  .service-card { padding: 36px 40px; border-right: 1.5px solid var(--black); border-bottom: 1.5px solid var(--black); cursor: pointer; transition: background .15s; }
  .service-card:nth-child(2n) { border-right: none; }
  .service-card:hover { background: var(--sage); }
  .service-card.dark { background: var(--black); color: var(--white); }
  .service-card.dark:hover { background: #1a1a1a; }
  .service-num { font-family: 'Space Mono', monospace; font-size: .68rem; color: var(--gray); margin-bottom: 16px; }
  .service-card.dark .service-num { color: #555; }
  .service-icon { margin-bottom: 14px; }
  .service-icon svg { width: 28px; height: 28px; }
  .service-title { font-size: 1.1rem; font-weight: 800; line-height: 1.25; margin-bottom: 10px; }
  .service-desc { font-size: .83rem; line-height: 1.6; color: #555; }
  .service-card.dark .service-desc { color: #aaa; }
  .service-arrow { display: inline-block; margin-top: 16px; font-family: 'Space Mono', monospace; font-size: .72rem; letter-spacing: .06em; }

  .advantage { background: var(--black); color: var(--white); padding: 80px 40px; display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; align-items: start; }
  .advantage-left h2 { font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 900; line-height: 1.1; letter-spacing: -.02em; margin-bottom: 24px; }
  .advantage-left .slash { font-family: 'Space Mono', monospace; }
  .advantage-left p { font-size: .9rem; color: #aaa; line-height: 1.65; }
  .adv-item { padding: 20px 0; border-bottom: 1px solid #333; display: grid; grid-template-columns: 36px 1fr; gap: 16px; }
  .adv-item:first-child { border-top: 1px solid #333; }
  .adv-num { font-family: 'Space Mono', monospace; font-size: .7rem; color: #555; padding-top: 2px; }
  .adv-content h4 { font-size: .95rem; font-weight: 700; margin-bottom: 4px; }
  .adv-content p { font-size: .83rem; color: #888; line-height: 1.55; }

  .pipeline-section { padding: 80px 40px; border-bottom: 1.5px solid var(--black); }
  .section-header { display: flex; align-items: baseline; gap: 16px; margin-bottom: 40px; }
  .section-header h2 { font-size: clamp(1.8rem, 3vw, 2.8rem); font-weight: 900; letter-spacing: -.02em; }
  .section-header .slash { font-family: 'Space Mono', monospace; }
  .section-tag { font-family: 'Space Mono', monospace; font-size: .7rem; color: var(--gray); border: 1px solid var(--gray-light); padding: 3px 10px; }
  .pipeline-flow { display: flex; align-items: stretch; overflow-x: auto; border: 1.5px solid var(--black); }
  .pipe-step { flex: 1; min-width: 130px; padding: 28px 20px; border-right: 1.5px solid var(--black); text-align: center; cursor: pointer; transition: background .15s; }
  .pipe-step:last-child { border-right: none; }
  .pipe-step:hover { background: var(--sage); }
  .pipe-step.done { background: var(--black); color: var(--white); }
  .pipe-step .p-icon { margin-bottom: 10px; display: flex; justify-content: center; }
  .pipe-step .p-icon svg { width: 24px; height: 24px; }
  .pipe-step .p-num { font-family: 'Space Mono', monospace; font-size: .62rem; color: var(--gray); margin-bottom: 6px; }
  .pipe-step.done .p-num { color: #555; }
  .pipe-step .p-name { font-size: .8rem; font-weight: 700; margin-bottom: 4px; }
  .pipe-step .p-agent { font-size: .68rem; color: var(--gray); font-family: 'Space Mono', monospace; }
  .pipe-step.done .p-agent { color: #555; }

  .pricing-section { padding: 80px 40px; background: var(--white); }
  .pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); border: 1.5px solid var(--black); margin-top: 40px; }
  .plan-col { padding: 36px 32px; border-right: 1.5px solid var(--black); }
  .plan-col:last-child { border-right: none; }
  .plan-col.featured { background: var(--black); color: var(--white); }
  .plan-label { font-family: 'Space Mono', monospace; font-size: .68rem; text-transform: uppercase; letter-spacing: .1em; color: var(--gray); margin-bottom: 20px; }
  .plan-col.featured .plan-label { color: #555; }
  .plan-price { font-size: 3rem; font-weight: 900; letter-spacing: -.03em; line-height: 1; margin-bottom: 4px; }
  .plan-period { font-size: .8rem; color: var(--gray); margin-bottom: 16px; }
  .plan-col.featured .plan-period { color: #666; }
  .plan-desc { font-size: .83rem; color: #555; line-height: 1.55; padding-bottom: 20px; border-bottom: 1px solid #e5e5e5; margin-bottom: 20px; }
  .plan-col.featured .plan-desc { color: #aaa; border-bottom-color: #333; }
  .plan-features { list-style: none; margin-bottom: 28px; }
  .plan-features li { font-size: .82rem; padding: 7px 0; border-bottom: 1px solid #f0f0f0; display: flex; gap: 10px; color: #444; }
  .plan-col.featured .plan-features li { color: #bbb; border-bottom-color: #222; }
  .plan-features li::before { content: '→'; color: var(--black); font-weight: 700; flex-shrink: 0; }
  .plan-col.featured .plan-features li::before { color: #fff; }
  .plan-cta { display: block; width: 100%; padding: 12px; font-family: 'Space Mono', monospace; font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-align: center; cursor: pointer; border: 1.5px solid var(--black); background: transparent; color: var(--black); text-transform: uppercase; text-decoration: none; }
  .plan-col.featured .plan-cta { background: var(--white); color: var(--black); border-color: var(--white); }

  .proof-section { padding: 80px 40px; border-top: 1.5px solid var(--black); border-bottom: 1.5px solid var(--black); }
  .proof-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border: 1.5px solid var(--black); margin-top: 40px; }
  .proof-card { padding: 32px; border-right: 1.5px solid var(--black); }
  .proof-card:last-child { border-right: none; }
  .proof-quote { font-size: .95rem; line-height: 1.65; color: #333; margin-bottom: 20px; font-style: italic; }
  .proof-author { display: flex; align-items: center; gap: 12px; }
  .proof-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--sage); border: 1.5px solid var(--black); display: flex; align-items: center; justify-content: center; }
  .proof-avatar svg { width: 18px; height: 18px; }
  .proof-name { font-size: .83rem; font-weight: 700; color: var(--black); }
  .proof-role { font-family: 'Space Mono', monospace; font-size: .68rem; color: var(--gray); }
  .proof-stars { font-family: 'Space Mono', monospace; font-size: .75rem; color: var(--black); margin-bottom: 12px; letter-spacing: .1em; }

  .cta-section { background: var(--black); color: var(--white); padding: 100px 40px; text-align: center; }
  .cta-section h2 { font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 900; line-height: 1.05; letter-spacing: -.03em; margin-bottom: 20px; }
  .cta-section .slash { font-family: 'Space Mono', monospace; }
  .cta-section p { font-size: 1rem; color: #888; max-width: 480px; margin: 0 auto 40px; line-height: 1.6; }
  .cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .cta-btn-primary { font-family: 'Space Mono', monospace; font-size: .82rem; font-weight: 700; padding: 14px 32px; background: var(--white); color: var(--black); border: none; cursor: pointer; letter-spacing: .06em; text-transform: uppercase; text-decoration: none; }
  .cta-btn-ghost { font-family: 'Space Mono', monospace; font-size: .82rem; font-weight: 700; padding: 14px 32px; background: transparent; color: var(--white); border: 1.5px solid #444; cursor: pointer; letter-spacing: .06em; text-transform: uppercase; text-decoration: none; }

  footer { background: #0a0a0a; color: var(--white); padding: 60px 40px 40px; display: grid; grid-template-columns: 1.2fr 1fr 1fr 1fr; gap: 40px; border-top: 1px solid #222; }
  footer h4 { font-family: 'Space Mono', monospace; font-size: .72rem; text-transform: uppercase; letter-spacing: .1em; color: #444; margin-bottom: 16px; }
  footer p, footer a { font-size: .85rem; color: #666; line-height: 1.7; text-decoration: none; display: block; }
  footer a:hover { color: var(--white); }
  .footer-brand { font-family: 'Space Mono', monospace; font-size: 1.4rem; font-weight: 700; color: var(--white); margin-bottom: 10px; }
  .footer-copy { font-size: .72rem; color: #333; margin-top: 40px; grid-column: 1/-1; border-top: 1px solid #1a1a1a; padding-top: 20px; font-family: 'Space Mono', monospace; }
`

export default function LandingPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <ScrollSpy />

      <nav>
        <div className="nav-logo"><span>CONTA</span><span>IA</span><span>PRO</span></div>
        <div className="nav-center"><span></span><span></span><span></span></div>
        <div className="nav-right">
          <Link href="/login" className="btn-ghost">ENTRAR</Link>
          <Link href="/cadastro" className="btn-solid">TESTAR GRÁTIS →</Link>
        </div>
      </nav>

      <section id="sec-hero" className="hero">
        <div className="hero-sidebar">
          <ul className="sidebar-nav">
            <li className="active" data-target="sec-hero">Bem-vindo ao ContaIA</li>
            <div className="sidebar-line"></div>
            <li data-target="sec-features">Funcionalidades</li>
            <div className="sidebar-line"></div>
            <li data-target="sec-diferencial">Nosso Diferencial</li>
            <div className="sidebar-line"></div>
            <li data-target="sec-precos">Planos e Preços</li>
            <div className="sidebar-line"></div>
            <li data-target="sec-depoimentos">Depoimentos</li>
          </ul>
        </div>
        <div className="hero-main">
          <h1 className="hero-title">
            <span className="slash">///</span> O Copiloto<br />
            Contábil que<br />
            <span className="light">fecha o mês</span><br />
            por você_
          </h1>
          <div className="hero-sub-row">
            <div>
              <div className="hero-label">■ Missão / Visão</div>
              <p className="hero-desc">Você já tem o conhecimento.<br /><strong>Nós automatizamos o trabalho repetitivo.</strong><br /><br />57 agentes especializados em legislação brasileira 2026, integrados num dashboard + WhatsApp, para que você feche mais clientes em menos tempo.</p>
            </div>
            <div>
              <div className="hero-tags">
                <span className="tag">01 / Simples Nacional</span>
                <span className="tag">02 / IRPJ·CSLL</span>
                <span className="tag">03 / eSocial</span>
                <span className="tag">04 / Folha CLT</span>
                <span className="tag">05 / Reforma Tributária</span>
                <span className="tag">06 / Conciliação</span>
                <span className="tag">07 / WhatsApp IA</span>
                <span className="tag">08 / CBS·IBS 2027</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="sec-features" className="faq-bar">
        <div className="faq-item active">Ver tudo &gt;</div>
        <div className="faq-item">Como funciona?</div>
        <div className="faq-item">O que é exatamente?</div>
        <div className="faq-item">E a qualidade?</div>
        <div className="faq-item">Preciso trocar de sistema?</div>
      </div>

      <section className="services">
        <div className="services-label">
          <h3>/// Serviços</h3>
          <div className="count">01 ——— 06</div>
        </div>
        <div className="services-grid">
          <div className="service-card dark">
            <div className="service-num">01</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>
            </div>
            <h3 className="service-title">Fechamento mensal automatizado para todos os clientes</h3>
            <p className="service-desc">Pipeline completo: coleta de docs → apuração → conciliação → guias → relatório. Um clique, tudo pronto.</p>
            <div className="service-arrow">↗ VER PIPELINE</div>
          </div>
          <div className="service-card">
            <div className="service-num">02</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h3 className="service-title">Triagem inteligente do WhatsApp do escritório</h3>
            <p className="service-desc">IA classifica por urgência, área e responsável. Responde FAQs automaticamente. Nunca mais mensagem perdida.</p>
            <div className="service-arrow">↗ SAIBA MAIS</div>
          </div>
          <div className="service-card">
            <div className="service-num">03</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <h3 className="service-title">Simulador CBS/IBS da Reforma Tributária 2027</h3>
            <p className="service-desc">Simule o impacto da EC 132/2023 para cada cliente. Cronograma 2026–2032. Relatório pronto para apresentar.</p>
            <div className="service-arrow">↗ SIMULAR AGORA</div>
          </div>
          <div className="service-card dark">
            <div className="service-num">04</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="service-title">Departamento pessoal: holerites, rescisões, admissões</h3>
            <p className="service-desc">Tabelas INSS/IRRF 2026 embutidas. Cálculos Python auditáveis. Do holerite até o eSocial em minutos.</p>
            <div className="service-arrow">↗ VER DEMO</div>
          </div>
          <div className="service-card">
            <div className="service-num">05</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <h3 className="service-title">Diagnóstico preventivo de malha fina PF e PJ</h3>
            <p className="service-desc">Cruzamento SPED × DCTFWeb × eSocial × Reinf antes da Receita Federal cruzar por você.</p>
            <div className="service-arrow">↗ SAIBA MAIS</div>
          </div>
          <div className="service-card">
            <div className="service-num">06</div>
            <div className="service-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            </div>
            <h3 className="service-title">Relatório gerencial mensal pronto para o cliente</h3>
            <p className="service-desc">DRE, balancete, KPIs e fluxo de caixa em PDF ou WhatsApp. Entregue mais valor sem trabalho adicional.</p>
            <div className="service-arrow">↗ VER EXEMPLO</div>
          </div>
        </div>
      </section>

      <section id="sec-diferencial" className="advantage">
        <div className="advantage-left">
          <h2><span className="slash">///</span> Por que o ContaIA é diferente_</h2>
          <p>Não é ChatGPT com wrapper. São 57 agentes especializados, cada um treinado na legislação brasileira específica, com tabelas embutidas e cálculos auditáveis via Python. O seu contador responsável revisa — a IA já fez o trabalho pesado.</p>
        </div>
        <div className="advantage-right">
          <div className="adv-item">
            <div className="adv-num">01</div>
            <div className="adv-content">
              <h4>Legislação 2026 embutida</h4>
              <p>LC 123/2006, CLT, RIR/2018, EC 132/2023, IN RFB — cada agente sabe a lei de cor e de ponta a ponta.</p>
            </div>
          </div>
          <div className="adv-item">
            <div className="adv-num">02</div>
            <div className="adv-content">
              <h4>Cálculos auditáveis em Python</h4>
              <p>Todo cálculo roda em código Python real, com memória salva em CSV. Nada de &quot;confie na IA&quot; — você vê cada passo.</p>
            </div>
          </div>
          <div className="adv-item">
            <div className="adv-num">03</div>
            <div className="adv-content">
              <h4>WhatsApp nativo, não integrado</h4>
              <p>A triagem de WhatsApp foi desenhada do zero para o ritmo de um escritório contábil real.</p>
            </div>
          </div>
          <div className="adv-item">
            <div className="adv-num">04</div>
            <div className="adv-content">
              <h4>Único preparado para 2027</h4>
              <p>CBS e IBS entram em vigor em 2027. O simulador da Reforma já está no produto. Seus concorrentes ainda não sabem o que fazer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pipeline-section">
        <div className="section-header">
          <h2><span className="slash">///</span> Pipeline de Fechamento</h2>
          <span className="section-tag">7 ETAPAS · AUTOMÁTICO</span>
        </div>
        <div className="pipeline-flow">
          <div className="pipe-step done">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <div className="p-num">01</div>
            <div className="p-name">Coleta Docs</div>
            <div className="p-agent">docs-pendentes</div>
          </div>
          <div className="pipe-step">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div className="p-num">02</div>
            <div className="p-name">Cadastro NF</div>
            <div className="p-agent">cadastro-nf</div>
          </div>
          <div className="pipe-step">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div className="p-num">03</div>
            <div className="p-name">Apuração</div>
            <div className="p-agent">simples / irpj</div>
          </div>
          <div className="pipe-step">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            </div>
            <div className="p-num">04</div>
            <div className="p-name">Conciliação</div>
            <div className="p-agent">bancária + cartões</div>
          </div>
          <div className="pipe-step">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <div className="p-num">05</div>
            <div className="p-name">Conferência</div>
            <div className="p-agent">conferencia-guia</div>
          </div>
          <div className="pipe-step">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            </div>
            <div className="p-num">06</div>
            <div className="p-name">Relatório</div>
            <div className="p-agent">relatorio-mensal</div>
          </div>
          <div className="pipe-step done">
            <div className="p-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </div>
            <div className="p-num">07</div>
            <div className="p-name">Entrega</div>
            <div className="p-agent">WhatsApp / PDF</div>
          </div>
        </div>
      </section>

      <section id="sec-precos" className="pricing-section">
        <div className="section-header">
          <h2><span className="slash">///</span> Planos e Preços</h2>
          <span className="section-tag">14 DIAS GRÁTIS · SEM CARTÃO</span>
        </div>
        <div className="pricing-grid">
          <div className="plan-col">
            <div className="plan-label">Solo</div>
            <div className="plan-price">R$297</div>
            <div className="plan-period">/mês · até 30 clientes</div>
            <div className="plan-desc">Contador autônomo que quer parar de trabalhar fins de semana fechando mês.</div>
            <ul className="plan-features">
              <li>Pipeline fechamento mensal</li>
              <li>57 agentes especializados</li>
              <li>Calendário fiscal com alertas</li>
              <li>Relatório mensal por cliente</li>
              <li>Suporte via chat</li>
            </ul>
            <Link href="/cadastro" className="plan-cta">COMEÇAR GRÁTIS →</Link>
          </div>
          <div className="plan-col featured">
            <div className="plan-label">Pro · Mais Popular</div>
            <div className="plan-price">R$697</div>
            <div className="plan-period">/mês · até 100 clientes</div>
            <div className="plan-desc">Escritório pequeno ou médio que quer escalar sem contratar auxiliar.</div>
            <ul className="plan-features">
              <li>Tudo do Solo</li>
              <li>Triagem WhatsApp com IA</li>
              <li>Departamento pessoal completo</li>
              <li>Simulador Reforma CBS/IBS</li>
              <li>Malha fina PF + PJ</li>
              <li>Onboarding + follow-up automático</li>
              <li>Suporte prioritário</li>
            </ul>
            <Link href="/cadastro" className="plan-cta">COMEÇAR GRÁTIS →</Link>
          </div>
          <div className="plan-col">
            <div className="plan-label">Enterprise</div>
            <div className="plan-price">R$1.497</div>
            <div className="plan-period">/mês · clientes ilimitados</div>
            <div className="plan-desc">Escritório médio/grande que precisa de multi-usuário e integrações.</div>
            <ul className="plan-features">
              <li>Tudo do Pro</li>
              <li>Due diligence + Valuation PME</li>
              <li>IRPF declaração completa</li>
              <li>Abertura/encerramento empresa</li>
              <li>Multi-usuário com permissões</li>
              <li>API + integração Domínio/Alterdata</li>
              <li>CSM dedicado</li>
            </ul>
            <Link href="/cadastro" className="plan-cta">FALAR COM COMERCIAL →</Link>
          </div>
        </div>
      </section>

      <section id="sec-depoimentos" className="proof-section">
        <div className="section-header">
          <h2><span className="slash">///</span> O que dizem os contadores</h2>
          <span className="section-tag">BETA · 47 ESCRITÓRIOS</span>
        </div>
        <div className="proof-grid">
          <div className="proof-card">
            <div className="proof-stars">★ ★ ★ ★ ★</div>
            <p className="proof-quote">&quot;Fechei o mês de 80 clientes em 3 dias. Antes levava duas semanas com dois auxiliares. O DAS do Simples já sai com memória de cálculo e conferência automática.&quot;</p>
            <div className="proof-author">
              <div className="proof-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div>
                <div className="proof-name">Ana Paula R.</div>
                <div className="proof-role">Sócia · Escritório Rodrigues &amp; Associados · SP</div>
              </div>
            </div>
          </div>
          <div className="proof-card">
            <div className="proof-stars">★ ★ ★ ★ ★</div>
            <p className="proof-quote">&quot;O simulador da Reforma Tributária virou meu principal argumento de venda. Apresento pro cliente o impacto do CBS/IBS no negócio dele e ele me vê como estrategista, não só contador.&quot;</p>
            <div className="proof-author">
              <div className="proof-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div>
                <div className="proof-name">Carlos M.</div>
                <div className="proof-role">Contador · Solo · BH/MG</div>
              </div>
            </div>
          </div>
          <div className="proof-card">
            <div className="proof-stars">★ ★ ★ ★ ★</div>
            <p className="proof-quote">&quot;A triagem do WhatsApp foi o que mais me surpreendeu. O escritório recebia 90 mensagens por dia. Agora 60% são respondidas automaticamente e o resto já chega classificado.&quot;</p>
            <div className="proof-author">
              <div className="proof-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <div>
                <div className="proof-name">Fernanda T.</div>
                <div className="proof-role">Diretora · Contábil Tavares · Curitiba/PR</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2><span className="slash">///</span> Pronto para fechar<br />o mês em metade do tempo_</h2>
        <p>14 dias grátis. Cancele quando quiser. Suporte humano desde o primeiro dia.</p>
        <div className="cta-btns">
          <Link href="/cadastro" className="cta-btn-primary">COMEÇAR GRÁTIS AGORA →</Link>
          <Link href="/simulador" className="cta-btn-ghost">VER DEMONSTRAÇÃO</Link>
        </div>
      </section>

      <footer>
        <div>
          <div className="footer-brand">ContaIA</div>
          <p>O copiloto de IA para escritórios contábeis brasileiros. 57 agentes especializados, legislação 2026 embutida.</p>
        </div>
        <div>
          <h4>Produto</h4>
          <Link href="#">Funcionalidades</Link>
          <Link href="#">Planos e Preços</Link>
          <Link href="/simulador">Simulador CBS/IBS</Link>
          <Link href="#">API &amp; Integrações</Link>
          <Link href="#">Changelog</Link>
        </div>
        <div>
          <h4>Recursos</h4>
          <Link href="#">Blog Contábil</Link>
          <Link href="#">Calendário Fiscal</Link>
          <Link href="#">Guia da Reforma</Link>
          <Link href="#">Status do sistema</Link>
        </div>
        <div>
          <h4>Empresa</h4>
          <Link href="#">Sobre nós</Link>
          <Link href="#">Parcerias CRC</Link>
          <Link href="#">Termos de uso</Link>
          <Link href="#">Política LGPD</Link>
        </div>
        <div className="footer-copy">© 2026 ContaIA · Todos os direitos reservados · CNPJ 00.000.000/0001-00</div>
      </footer>
    </>
  )
}
