// Portfolio: everything Rubrion has actually built, by who it was built for.
// Folder layout in ~/rubrion is the source of truth: projects at the root were
// built by Rubrion directly, `sennatech/*` through Sennatech.
//
// Public sites show a real screenshot (`image`, from
// public/work/<image>-{1600,900}.webp); private apps and internal tools show a
// drawn mockup of their kind (`mock`) instead, never real data.
import type { L } from './locale';

export type Credit = 'rubrion' | 'sennatech';
export type Service = 'platforms' | 'agents' | 'data' | 'sites' | 'products';
/** What the work is, for grouping and filtering. */
export type Kind = 'saas' | 'site' | 'library';
export type Mock = 'dashboard' | 'chat' | 'site' | 'mobile' | 'table' | 'report';

export interface Work {
	slug: string;
	name: L;
	credit: Credit;
	type: Kind;
	kind: L;
	summary: L;
	problem: L;
	built: L;
	stack: string[];
	services: Service[];
	url?: string;
	/** For a client build of one of our templates: the template's own demo. */
	demo?: string;
	image?: string;
	mock?: Mock;
	/** Public source code, for open-source work. */
	repo?: string;
	/** Shown in the home hero slider (needs `image`), in this order. */
	hero?: number;
	/** In the hero, takes the whole screen alone instead of half a pair. */
	single?: boolean;
	/** A different picture for the hero (public/work/<heroImage>-{1600,900}.webp). */
	heroImage?: string;
	/** A showcase of other entries (their slugs): its page links to them, and it stays out of the catalogue and counts. */
	parts?: string[];
	/** For a showcase: list it in the catalogue too, next to its parts (a product family). */
	family?: boolean;
	/** A video for the case page, in place of the picture (public/video/<video>-<lang>.{mp4,webp}). */
	video?: string;
	/** How it works, in detail: short sections on the case page, under what we built. */
	details?: { title: L; text: L }[];
	/** Rubrion advised on it (consultancy) rather than built it: the case says so. */
	consultancy?: boolean;
}

export const credits: Record<Credit, { name: string; url?: string; note: L }> = {
	rubrion: { name: 'Rubrion', note: { en: 'Built by Rubrion', pt: 'Feito pela Rubrion' } },
	sennatech: { name: 'Sennatech', url: 'https://www.linkedin.com/company/sennatechnology', note: { en: 'Delivered with Sennatech', pt: 'Entregue com a Sennatech' } },
};

export const work: Work[] = [
	{
		slug: 'rubry',
		name: { en: 'Rubry', pt: 'Rubry' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Your own AI agent, on your infrastructure', pt: 'Seu próprio agente de IA, na sua infraestrutura' },
		summary: {
			en: 'An AI agent for your business, on your own infrastructure: we build it in your cloud or on-premise, on the model you choose, or you build it yourself from an open-source template. rubry.ai is where you test it, next to our agents, and share it on the Agent Hub.',
			pt: 'Um agente de IA para o seu negócio, na sua própria infraestrutura: construímos na sua nuvem ou on-premise, no modelo que você escolher, ou você mesmo cria a partir de um template de código aberto. O rubry.ai é onde você testa, ao lado dos nossos agentes, e compartilha no Hub de agentes.',
		},
		problem: {
			en: 'Businesses want agents that know their work, without handing their data to someone else’s platform or standing up servers, and want to try them in a real chat before committing to a build.',
			pt: 'Empresas querem agentes que conheçam o trabalho delas, sem entregar seus dados à plataforma de outra empresa nem manter servidores, e querem testá-los num chat de verdade antes de investir num projeto.',
		},
		built: {
			en: 'The chat (rubry.ai) with streaming, tools, voice and per-agent sessions, guarded by Turnstile and a daily budget; the Agent Hub (rubry.ai/agents), where the community lists the agents it builds; and the rubry template: a middleware Worker (API keys, provider, settings page) and Mastra agents on Workers with automatic routing, on our open-source library @rubrion/mastra-cloudflare. Docs at docs.rubry.ai. Brad and Equânime run on their own stacks and answer in the same chat.',
			pt: 'O chat (rubry.ai), com streaming, ferramentas, voz e sessões por agente, protegido por Turnstile e orçamento diário; o Agent Hub (rubry.ai/agents), onde a comunidade lista os agentes que cria; e o template rubry: um Worker de middleware (chaves de API, provedor, página de configurações) e agentes Mastra nos Workers com roteamento automático, sobre nossa biblioteca de código aberto @rubrion/mastra-cloudflare. Documentação em docs.rubry.ai. O Brad e o Equânime rodam nas próprias bases e respondem no mesmo chat.',
		},
		stack: ['Cloudflare Workers', 'Mastra', 'Workers AI', 'D1', 'Astro'],
		services: ['agents', 'products'],
		url: 'https://rubry.ai',
		image: 'rubry',
		video: 'rubry',
		repo: 'https://github.com/rubrion/rubry',
		heroImage: 'rubry-hero',
		hero: 0,
	},
	{
		slug: 'agent-libraries',
		name: { en: 'Open-source agent libraries', pt: 'Bibliotecas de agentes de código aberto' },
		credit: 'rubrion',
		type: 'library',
		kind: { en: 'mastra-cloudflare and Beholder, on npm', pt: 'mastra-cloudflare e Beholder, no npm' },
		summary: {
			en: 'The libraries under our agents, open source on npm: @rubrion/mastra-cloudflare runs Mastra agents on Cloudflare Workers, and Beholder puts an assistant inside any app, from the agent Worker to the React chat.',
			pt: 'As bibliotecas por trás dos nossos agentes, de código aberto no npm: @rubrion/mastra-cloudflare roda agentes Mastra nos Workers da Cloudflare, e o Beholder coloca um assistente dentro de qualquer app, do Worker de agentes ao chat em React.',
		},
		problem: {
			en: 'Every agent we built started with the same plumbing: an API the chat clients understand, memory, routing between agents, identity, budgets and a chat UI. Rewriting it per project was slow and left each one slightly different.',
			pt: 'Todo agente que construímos começava com o mesmo encanamento: uma API que os clientes de chat entendem, memória, roteamento entre agentes, identidade, orçamento e uma interface de chat. Reescrever isso a cada projeto era lento e deixava cada um um pouco diferente.',
		},
		built: {
			en: 'Two layers. @rubrion/mastra-cloudflare (GPL-3.0) is the base: agents as config, an OpenAI-compatible server with streaming, a planner across agents, Mastra memory on D1, Workers AI or any OpenAI-compatible model, and opt-in tools to read files, browse and run background jobs. Beholder (MIT) builds on it for in-app assistants: @rubrion/beholder-server adds the agent Worker and a gateway that decides who may ask, with budgets and plans; @rubrion/beholder-react adds the floating chat, the full assistant screen and the Beholder mascot. They power rubry.ai, Gestus and Equânime.',
			pt: 'Duas camadas. @rubrion/mastra-cloudflare (GPL-3.0) é a base: agentes como configuração, um servidor compatível com a OpenAI com streaming, um planejador entre agentes, memória Mastra no D1, Workers AI ou qualquer modelo compatível com a OpenAI, e ferramentas opcionais para ler arquivos, navegar e rodar tarefas em segundo plano. O Beholder (MIT) se apoia nela para assistentes dentro do app: @rubrion/beholder-server traz o Worker de agentes e um gateway que decide quem pode perguntar, com orçamento e planos; @rubrion/beholder-react traz o chat flutuante, a tela de assistente completa e o mascote Beholder. Elas sustentam o rubry.ai, a Gestus e o Equânime.',
		},
		details: [
			{
				title: { en: 'Limits you can see', pt: 'Limites que dá para ver' },
				text: {
					en: 'By default a reply may take up to 5 tool rounds and “auto” may split a request across up to 3 agents; both are settings. Every reply reports its token usage, summed over the planner, every agent and every tool round.',
					pt: 'Por padrão, uma resposta pode usar até 5 rodadas de ferramentas e o “auto” pode dividir um pedido entre até 3 agentes; os dois são configuráveis. Cada resposta informa o uso de tokens, somando o planejador, cada agente e cada rodada de ferramenta.',
				},
			},
			{
				title: { en: 'Tools that stay opt-in', pt: 'Ferramentas só quando você liga' },
				text: {
					en: 'The file tool hands long documents to the model one section at a time. The browser tool opens up to 3 public pages per call and blocks private addresses. Long work runs as a background job. An agent has none of these until you add them.',
					pt: 'A ferramenta de arquivos entrega documentos longos ao modelo uma seção por vez. A de navegador abre até 3 páginas públicas por chamada e bloqueia endereços privados. Trabalho longo roda em segundo plano. O agente não tem nenhuma delas até você adicionar.',
				},
			},
		],
		stack: ['Mastra', 'Cloudflare Workers', 'Workers AI', 'D1', 'Hono', 'React', 'TypeScript'],
		services: ['agents'],
		url: 'https://www.npmjs.com/org/rubrion',
		image: 'agent-libraries',
		video: 'agent-libraries',
		demo: 'https://beholder.rubrion.ai',
		heroImage: 'agent-libraries-hero',
		hero: 1,
		parts: ['mastra-cloudflare', 'beholder'],
	},
	{
		slug: 'advogue',
		name: { en: 'Advogue', pt: 'Advogue' },
		credit: 'rubrion',
		type: 'site',
		kind: { en: 'Law firm website template', pt: 'Template de site para advocacia' },
		summary: {
			en: 'A 17-page bilingual law-firm site with digit-roller counters, a page wipe and a scripted intake chat.',
			pt: 'Site bilíngue de advocacia com 17 páginas, contadores em rolo, transição de página e chat de triagem roteirizado.',
		},
		problem: {
			en: 'Small firms need a site that reads as established, ranks locally and takes enquiries without a receptionist on chat.',
			pt: 'Escritórios pequenos precisam de um site que transmita solidez, apareça nas buscas locais e receba contatos sem alguém de plantão no chat.',
		},
		built: {
			en: 'Static Astro pages on a Cloudflare Worker, English and Portuguese with device-language detection, Turnstile-protected forms and a decision-tree chat that hands pricing questions to WhatsApp. The same finish serves a practising lawyer at barlow.adv.br.',
			pt: 'Páginas estáticas em Astro num Worker da Cloudflare, em português e inglês com detecção do idioma do dispositivo, formulários protegidos por Turnstile e um chat em árvore de decisão que passa dúvidas de preço para o WhatsApp. O mesmo acabamento atende um advogado de verdade em barlow.adv.br.',
		},
		stack: ['Astro', 'Cloudflare Workers', 'GSAP', 'Turnstile'],
		services: ['sites'],
		url: 'https://law.rubrion.ai',
		image: 'law-demo',
		hero: 6,
	},
	{
		slug: 'vet-clinic-template',
		name: { en: 'Animally', pt: 'Animally' },
		credit: 'rubrion',
		type: 'site',
		kind: { en: 'Veterinary clinic website template', pt: 'Template de site para clínica veterinária' },
		summary: {
			en: 'Our vet clinic template, live for Animally: a vet in São Carlos who visits exotic and household pets at home, with booking, emails and a chat.',
			pt: 'Nosso template de clínica veterinária, no ar para a Animally: uma veterinária de São Carlos que atende pets exóticos e domésticos em casa, com agendamento, e-mails e chat.',
		},
		problem: {
			en: 'Clinics need a warm, trustworthy site that books visits and answers “how much?”, without paying for a build from scratch. Animally, a new practice with no clinic yet, also needed honest positioning and no full-time assistant.',
			pt: 'Clínicas precisam de um site acolhedor e confiável que agende consultas e responda “quanto custa?”, sem pagar por um projeto do zero. A Animally, uma prática nova ainda sem clínica, também precisava de um posicionamento honesto e de dispensar uma assistente em tempo integral.',
		},
		built: {
			en: 'The template: static Astro pages on a Cloudflare Worker in English and Portuguese, a booking wizard with confirmation emails, a scripted chat with WhatsApp handoff, hand-drawn pets animated with GSAP, and every text, colour and photo swappable per clinic (demo at vet.rubrion.ai, as a fictional clinic). For Animally: its brand and copy, a booking wizard that checks the service area, and emails to the team and the client through Resend and Email Routing.',
			pt: 'O template: páginas estáticas em Astro num Worker da Cloudflare, em português e inglês, agendamento em etapas com e-mails de confirmação, chat roteirizado com passagem para o WhatsApp, pets desenhados à mão animados com GSAP, e todos os textos, cores e fotos trocáveis por clínica (demo em vet.rubrion.ai, como uma clínica fictícia). Para a Animally: marca e textos próprios, agendamento que confere a área atendida, e e-mails para a equipe e para o cliente pelo Resend e Email Routing.',
		},
		stack: ['Astro', 'Cloudflare Workers', 'Resend', 'Email Routing', 'GSAP'],
		services: ['sites'],
		url: 'https://animally.pet',
		demo: 'https://vet.rubrion.ai',
		image: 'animally',
		hero: 7,
	},
	{
		slug: 'brad',
		name: { en: 'Brad', pt: 'Brad' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Marketing agent on WhatsApp', pt: 'Agente de marketing no WhatsApp' },
		summary: {
			en: 'Brad learns your brand, turns your website into blog posts and posts for every social network, and answers your WhatsApp. You approve from the chat.',
			pt: 'O Brad aprende a sua marca, transforma o seu site em posts de blog e para todas as redes sociais e atende o seu WhatsApp. Você aprova pelo chat.',
		},
		problem: {
			en: 'Small teams know they should post, but every post starts from a blank page, each network wants its own format, and the WhatsApp keeps ringing meanwhile.',
			pt: 'Equipes pequenas sabem que deveriam postar, mas todo post começa numa página em branco, cada rede pede um formato diferente e o WhatsApp não para de tocar enquanto isso.',
		},
		built: {
			en: 'Agents on Mastra: a writer that drafts a blog post and a post per network from the site’s own pages, a fact-checker that flags unsupported claims, the owner’s assistant on WhatsApp (list, edit, approve or reject drafts, quick copy and banners) and a front desk that answers the business’s contacts. Drafts follow a per-tenant brand kit, run as scheduled background jobs and publish to the blog and newsletter on EdgeLetter and to LinkedIn, Instagram, Threads, Facebook, X, Bluesky, Mastodon, Discord, Telegram and DEV, with one-tap sharing for Reddit, Hacker News and Medium. What a chat may do comes from the sender’s WhatsApp identity, never from what it says, and approving from the chat takes two separate messages, so one injected message can’t publish. An MCP server (OAuth sign-in, no API key) opens the same pipeline to Claude, ChatGPT, Cursor or any MCP client: the owner’s own AI reads the site’s pages and the brand kit, writes and fixes drafts, and publishes or schedules one only when asked, while Brad draws the covers and fact-checks every claim. Workers AI by default, or any OpenAI-compatible model.',
			pt: 'Agentes em Mastra: um redator que escreve um post de blog e um post por rede a partir das páginas do próprio site, um verificador que aponta afirmações sem base, o assistente do dono no WhatsApp (listar, editar, aprovar ou recusar rascunhos, textos rápidos e banners) e um atendente que responde os contatos do negócio. Os rascunhos seguem o kit de marca de cada cliente, rodam como tarefas agendadas em segundo plano e publicam no blog e na newsletter do EdgeLetter e no LinkedIn, Instagram, Threads, Facebook, X, Bluesky, Mastodon, Discord, Telegram e DEV, com compartilhamento em um toque para Reddit, Hacker News e Medium. O que cada conversa pode fazer vem da identidade de quem manda no WhatsApp, nunca do que a mensagem diz, e aprovar pelo chat exige duas mensagens separadas, então uma mensagem injetada não consegue publicar. Um servidor MCP (login por OAuth, sem chave de API) abre o mesmo fluxo para o Claude, o ChatGPT, o Cursor ou qualquer cliente MCP: a IA do próprio dono lê as páginas do site e o kit de marca, escreve e corrige rascunhos, e só publica ou agenda quando ele pede, enquanto o Brad desenha as capas e verifica cada afirmação. Workers AI por padrão, ou qualquer modelo compatível com a OpenAI.',
		},
		details: [
			{
				title: { en: 'Your own AI as the writer', pt: 'A sua IA como redatora' },
				text: {
					en: 'Connect Claude, ChatGPT, Cursor or another MCP client once, sign in and pick a brand. Your AI gets the site’s pages, the brand kit and each network’s limits, and writes the blog post and one text per network. One connection works on one brand and can be cut off at any time.',
					pt: 'Conecte o Claude, o ChatGPT, o Cursor ou outro cliente MCP uma vez, entre e escolha a marca. A sua IA recebe as páginas do site, o kit de marca e os limites de cada rede, e escreve o post do blog e um texto por rede. Cada conexão vale para uma marca e pode ser desligada a qualquer momento.',
				},
			},
			{
				title: { en: 'What it can’t do on its own', pt: 'O que ela não faz sozinha' },
				text: {
					en: 'Every draft is checked against the pages it was written from, and only Brad’s checker can mark it as passed. A draft with open issues isn’t published unless the owner says so. The AI can’t change WhatsApp, models or keys, or see other brands.',
					pt: 'Todo rascunho é conferido com as páginas de onde saiu, e só o verificador do Brad pode marcá-lo como aprovado. Um rascunho com pendências não é publicado a menos que o dono mande. A IA não muda WhatsApp, modelos ou chaves, nem vê outras marcas.',
				},
			},
		],
		stack: ['Mastra', 'TypeScript', 'Hono', 'D1', 'Astro', 'WhatsApp', 'EdgeLetter', 'MCP'],
		services: ['agents'],
		url: 'https://brad.app.br',
		image: 'brad',
	},
	{
		slug: 'curriclean',
		name: { en: 'CurriClean', pt: 'CurriClean' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'AI job-search assistant', pt: 'Assistente de busca de emprego com IA' },
		summary: {
			en: 'Know how well your CV fits a job before you apply: a fit score, the gaps, a tailored CV and interview questions, then every application on one board.',
			pt: 'Saiba quanto o seu currículo combina com a vaga antes de se candidatar: nota de aderência, lacunas, currículo adaptado e perguntas de entrevista, e todas as candidaturas em um só quadro.',
		},
		problem: {
			en: 'Job seekers send the same CV everywhere, never learn why it misses, and lose track of where they applied.',
			pt: 'Quem procura emprego manda o mesmo currículo para todo lado, nunca sabe por que não passa e perde a conta de onde se candidatou.',
		},
		built: {
			en: 'A Hono API on Cloudflare Workers with D1 and KV, Workers AI for schema-validated analysis, PDF upload, and a Next.js 16 app on Workers with a drag-and-drop pipeline. Free credit every day, Stripe packs for more, sign-in by email or Google and GitHub, English and Portuguese. The CV is never stored, only a hash of it. Jobs for you matches the CV against open postings from company career pages and job boards, refreshed every day: mostly Brazil, plus Portugal, the US and Europe. An MCP server (OAuth sign-in, no key to paste) lets Claude, ChatGPT or any MCP client find jobs, read a full posting and save it to the board; finding and reading jobs is free, and a CurriClean fit analysis or tailored CV uses credits.',
			pt: 'Uma API em Hono no Cloudflare Workers com D1 e KV, Workers AI para a análise validada por schema, upload de PDF, e um app em Next.js 16 no Workers com quadro de candidaturas arrastável. Crédito grátis todo dia, pacotes pelo Stripe para mais, login por e-mail ou Google e GitHub, em inglês e português. O currículo nunca é guardado, só um hash dele. Vagas para você compara o currículo com vagas abertas em páginas de carreira e sites de vagas, atualizadas todo dia: a maioria no Brasil, além de Portugal, EUA e Europa. Um servidor MCP (login por OAuth, sem chave para colar) deixa o Claude, o ChatGPT ou qualquer cliente MCP achar vagas, ler o anúncio completo e salvar no quadro; achar e ler vagas é grátis, e a análise de aderência ou o currículo adaptado do CurriClean usam créditos.',
		},
		details: [
			{
				title: { en: 'Jobs from your own AI', pt: 'Vagas pela sua própria IA' },
				text: {
					en: 'Connect Claude or ChatGPT, share your CV in the chat and ask for jobs that fit. Your AI gets open postings from CurriClean, reads the full text, compares it with your CV using its own model, and saves the ones you like to your board. The CV is used for each request and not stored.',
					pt: 'Conecte o Claude ou o ChatGPT, mande o currículo no chat e peça vagas que combinem. A sua IA recebe vagas abertas do CurriClean, lê o anúncio completo, compara com o currículo usando o próprio modelo e salva no quadro as que você gostar. O currículo é usado em cada pedido e não é guardado.',
				},
			},
			{
				title: { en: 'Two depths of checking', pt: 'Dois níveis de análise' },
				text: {
					en: 'A quick read by your own AI is free and good for going through many jobs. A CurriClean analysis uses credits and stays on the application: a score from 0 to 100, strengths, gaps and likely interview questions, then CV bullets rewritten for the gaps.',
					pt: 'A leitura rápida pela sua IA é grátis e serve para passar por muitas vagas. A análise do CurriClean usa créditos e fica na candidatura: nota de 0 a 100, pontos fortes, lacunas e prováveis perguntas de entrevista, depois os tópicos do currículo reescritos para as lacunas.',
				},
			},
			{
				title: { en: 'Where the jobs come from', pt: 'De onde vêm as vagas' },
				text: {
					en: 'Over 90,000 open postings in December 2026, from company career pages and job boards such as Gupy, Greenhouse, Ashby, Lever and ITJobs.pt.',
					pt: 'Mais de 90 mil vagas abertas em dezembro de 2026, de páginas de carreira e sites de vagas como Gupy, Greenhouse, Ashby, Lever e ITJobs.pt.',
				},
			},
		],
		stack: ['Cloudflare Workers', 'Hono', 'D1', 'Workers AI', 'Next.js', 'Stripe', 'MCP'],
		services: ['agents', 'products'],
		url: 'https://curriclean.com',
		image: 'curriclean',
		repo: 'https://github.com/rubrion/curriclean',
		hero: 3,
	},
	{
		slug: 'edgeletter',
		name: { en: 'EdgeLetter', pt: 'EdgeLetter' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Newsletter & blog platform', pt: 'Plataforma de newsletter e blog' },
		summary: {
			en: 'Write it once, send it to everyone who asked: anyone gets a blog and a newsletter at their own address, free to start.',
			pt: 'Escreva uma vez e envie para todos que pediram: qualquer pessoa ganha um blog e uma newsletter no próprio endereço, de graça para começar.',
		},
		problem: {
			en: 'Publishing platforms charge more as your list grows, and keep your readers on their domain. Writers pay a success tax.',
			pt: 'Plataformas de publicação cobram mais conforme a lista cresce e prendem os leitores no domínio delas. Quem escreve paga um imposto pelo sucesso.',
		},
		built: {
			en: 'A self-serve platform on one Cloudflare Worker (Astro SSR, D1, R2, Queues): sign-up gives <handle>.edgeletter.blog, a Markdown editor with media and an optional AI proofread, double opt-in and one-click unsubscribe, queued sending through Resend with a per-recipient ledger, open and click stats, Stripe plans, and custom domains on Pro through Cloudflare for SaaS.',
			pt: 'Uma plataforma self-service em um só Worker da Cloudflare (Astro SSR, D1, R2, Queues): o cadastro dá <handle>.edgeletter.blog, um editor em Markdown com mídia e revisão opcional por IA, confirmação dupla e descadastro em um clique, envio em fila pela Resend com registro por destinatário, estatísticas de abertura e clique, planos pelo Stripe e domínio próprio no Pro via Cloudflare for SaaS.',
		},
		details: [
			{
				title: { en: 'How a send works', pt: 'Como funciona um envio' },
				text: {
					en: 'Publishing records a campaign and puts the recipients on a queue in batches of 50, sent through Resend’s batch API. Every recipient has a row in a ledger: sending, sent, failed or skipped. The campaign’s numbers are counted from those rows.',
					pt: 'Publicar registra uma campanha e põe os destinatários em uma fila, em lotes de 50, enviados pela API de lotes do Resend. Cada destinatário tem uma linha em um registro: enviando, enviado, com falha ou pulado. Os números da campanha são contados a partir dessas linhas.',
				},
			},
			{
				title: { en: 'Why nobody gets it twice', pt: 'Por que ninguém recebe duas vezes' },
				text: {
					en: 'If a batch is retried, recipients already finished are skipped, and the batch carries a key made from the campaign and its exact recipients, so Resend refuses to send the same batch again. Only temporary failures are retried.',
					pt: 'Se um lote é repetido, quem já terminou é pulado, e o lote leva uma chave feita da campanha e dos destinatários exatos, então o Resend não envia o mesmo lote de novo. Só falhas temporárias são repetidas.',
				},
			},
			{
				title: { en: 'A clean list', pt: 'Uma lista limpa' },
				text: {
					en: 'Readers confirm by email before they join and leave in one click. Addresses that bounce or complain stop receiving. Posts also go out by RSS.',
					pt: 'O leitor confirma por e-mail antes de entrar e sai com um clique. Endereços que voltam ou reclamam param de receber. Os posts também saem por RSS.',
				},
			},
		],
		stack: ['Astro', 'Cloudflare Workers', 'D1', 'R2', 'Queues', 'Resend', 'Stripe'],
		services: ['products', 'sites'],
		url: 'https://edgeletter.blog',
		image: 'edgeletter',
		repo: 'https://github.com/rubrion/edgeletter',
		hero: 2,
	},
	{
		slug: 'rubrion-harvest',
		name: { en: 'Rubrion Harvest', pt: 'Rubrion Harvest' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Data API: tenders, jobs, news and leads', pt: 'API de dados: licitações, vagas, notícias e leads' },
		summary: {
			en: 'Public tenders, job openings, news and company leads, collected every day and put in one format. Choose the data you want and get it through an API, by email or in your AI tool.',
			pt: 'Licitações, vagas, notícias e leads de empresas, coletados todo dia e em um só formato. Escolha os dados que quer e receba por API, por e-mail ou na sua ferramenta de IA.',
		},
		problem: {
			en: 'Public data is spread over dozens of portals, each with its own format. Every team that needs it writes its own scrapers, then finds out days later that one of them stopped.',
			pt: 'Os dados públicos estão espalhados por dezenas de portais, cada um com seu formato. Cada equipe que precisa deles escreve os próprios coletores e só descobre dias depois que um parou.',
		},
		built: {
			en: 'Two parts on Cloudflare Workers. A collection platform reads each source on its own schedule, with queues, retries, D1 for what is current and R2 for the archive. On top of it, the product: a site in English and Portuguese, a REST API with an OpenAPI description, an MCP server for AI agents, daily email alerts, teams and API keys, and monthly plans per data set, in reais through AbacatePay and in dollars through Stripe. The leads are companies with a public help center, scored from 0 to 100 on how ready each one is for an AI agent, with the reasons.',
			pt: 'Duas partes no Cloudflare Workers. Uma plataforma de coleta lê cada fonte no seu próprio horário, com filas, novas tentativas, D1 para o que está em dia e R2 para o arquivo. Em cima dela, o produto: um site em português e inglês, uma API REST com descrição OpenAPI, um servidor MCP para agentes de IA, alertas diários por e-mail, equipes e chaves de API, e planos mensais por conjunto de dados, em reais pelo AbacatePay e em dólares pelo Stripe. Os leads são empresas com central de ajuda pública, com nota de 0 a 100 de quanto cada uma está pronta para um agente de IA, e os motivos.',
		},
		details: [
			{
				title: { en: 'How collecting works', pt: 'Como funciona a coleta' },
				text: {
					en: 'Only public sources, read as each site’s robots.txt allows and with requests spaced out per site. Every item is checked against its format before it is stored, and a daily report shows what each source brought, what failed and what it cost.',
					pt: 'Só fontes públicas, lidas como o robots.txt de cada site permite e com os pedidos espaçados por site. Cada item é conferido contra o formato antes de ser guardado, e um relatório diário mostra o que cada fonte trouxe, o que falhou e quanto custou.',
				},
			},
			{
				title: { en: 'An item counts once', pt: 'Um item conta uma vez' },
				text: {
					en: 'A plan is a number of new items a month. One you already got never counts again, in the API, the app or an AI agent, and seeing how many items match a search takes nothing from the plan.',
					pt: 'Um plano é um número de itens novos por mês. Um item que você já recebeu não conta de novo, seja na API, no app ou em um agente de IA, e ver quantos itens uma busca encontra não gasta nada do plano.',
				},
			},
			{
				title: { en: 'In the AI you already use', pt: 'Na IA que você já usa' },
				text: {
					en: 'Add one address to Claude, ChatGPT, Cursor or another MCP client and sign in, with no key to paste. The agent searches the data and reads the whole documentation, so it can also write the integration. It can only read.',
					pt: 'Adicione um endereço ao Claude, ao ChatGPT, ao Cursor ou a outro cliente MCP e entre na conta, sem chave para colar. O agente busca os dados e lê a documentação inteira, então também pode escrever a integração. Ele só pode ler.',
				},
			},
			{
				title: { en: 'How much is there', pt: 'Quanto tem lá' },
				text: {
					en: 'In December 2026: over 24,000 open tenders from all of Brazil, 95,000 job openings, 11,000 headlines and 186,000 companies with a help center.',
					pt: 'Em dezembro de 2026: mais de 24 mil licitações abertas de todo o Brasil, 95 mil vagas, 11 mil manchetes e 186 mil empresas com central de ajuda.',
				},
			},
		],
		stack: ['Cloudflare Workers', 'D1', 'R2', 'Queues', 'Durable Objects', 'React', 'MCP', 'Stripe', 'AbacatePay'],
		services: ['data', 'products'],
		url: 'https://harvest.rubrion.ai',
		image: 'rubrion-harvest',
		hero: 4,
	},
	{
		slug: 'mondesa',
		name: { en: 'MonDesa', pt: 'MonDesa' },
		credit: 'rubrion',
		type: 'site',
		kind: { en: 'IoT disaster monitoring, sister org', pt: 'Monitoramento de desastres com IoT, organização irmã' },
		summary: {
			en: 'The site of our sister organisation, which builds IoT early-warning systems for natural disasters.',
			pt: 'O site da nossa organização irmã, que desenvolve sistemas de alerta antecipado com IoT para desastres naturais.',
		},
		problem: {
			en: 'Research projects and partners needed one clear home in two languages.',
			pt: 'Projetos de pesquisa e parceiros precisavam de um endereço claro, em dois idiomas.',
		},
		built: {
			en: 'A static Astro site on Cloudflare, each page mounted as its own island, bilingual.',
			pt: 'Um site estático em Astro na Cloudflare, cada página montada como uma ilha, bilíngue.',
		},
		stack: ['Astro', 'Cloudflare'],
		services: ['sites'],
		url: 'https://mondesa.com.br',
		image: 'mondesa',
		repo: 'https://github.com/MonDesa/mondesa-web-client',
	},
	{
		slug: 'gestus',
		name: { en: 'Gestus', pt: 'Gestus' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'AI for architecture firms', pt: 'IA para escritórios de arquitetura' },
		summary: {
			en: 'The architect’s AI: it remembers deadlines and meeting notes, checks drawings against the rules and the brief, organises phases and hours, and warns when a phase runs late.',
			pt: 'A IA do arquiteto: lembra prazos e o que ficou combinado, confere pranchas contra o regulamento e o briefing, organiza fases e horas e avisa quando uma fase atrasa.',
		},
		problem: {
			en: 'As an architecture firm grows, the method lives in people’s heads: deadlines slip, drawings leave unchecked and hours run over before anyone notices.',
			pt: 'Quando o escritório de arquitetura cresce, o método fica na cabeça das pessoas: prazos escapam, pranchas saem sem conferência e as horas estouram antes que alguém perceba.',
		},
		built: {
			en: 'Five Workers: a Hono API on D1, an assistant of Mastra agents on Workers AI (@rubrion/mastra-cloudflare) with read-only tools over each office’s data, an Astro and React app, an admin behind Cloudflare Access and the site; plus apps for Android, iPhone and iPad, Windows, macOS and Linux (Google Play, App Store, Microsoft Store and direct downloads) that stay in step with the browser, a 14-day trial with no card and Playwright end-to-end tests with accessibility checks. It began as Cerne, a legacy app moved off a single SQLite file, and was rebranded as Gestus.',
			pt: 'Cinco Workers: uma API em Hono com D1, um assistente de agentes Mastra no Workers AI (@rubrion/mastra-cloudflare) com ferramentas somente leitura sobre os dados de cada escritório, um app em Astro e React, um painel interno atrás do Cloudflare Access e o site; mais apps para Android, iPhone e iPad, Windows, macOS e Linux (Google Play, App Store, Microsoft Store e download direto) sempre em dia com o navegador, teste de 14 dias sem cartão e testes ponta a ponta com Playwright e verificação de acessibilidade. Começou como Cerne, um app legado migrado de um único arquivo SQLite, e virou Gestus.',
		},
		details: [
			{
				title: { en: 'Status that comes from the drawings', pt: 'Status que vem das pranchas' },
				text: {
					en: 'Publish every drawing in a deliverable and the deliverable is published; nobody updates it by hand. Each revision (R01, R02…) keeps a note of what changed, on the drawing itself, and each drawing has a checklist to go through before it reaches the client.',
					pt: 'Publicou todas as pranchas de um entregável, o entregável está publicado; ninguém atualiza à mão. Cada revisão (R01, R02…) guarda o que mudou, na própria prancha, e cada prancha tem uma lista de conferência antes de ir para o cliente.',
				},
			},
			{
				title: { en: 'Hours against the budget', pt: 'Horas contra o orçado' },
				text: {
					en: 'Hours are planned and then confirmed per project and phase, and compared with the hours budgeted. Gestus warns when a phase runs late, when hours pass the budget and when there is an appointment today.',
					pt: 'As horas são planejadas e depois confirmadas por projeto e fase, e comparadas com as horas orçadas. A Gestus avisa quando uma fase atrasa, quando as horas passam do orçado e quando há compromisso no dia.',
				},
			},
			{
				title: { en: 'At the desk and on site', pt: 'Na prancheta e no canteiro' },
				text: {
					en: 'The same Gestus runs in the browser, on Android, on iPhone and iPad, and on Windows, macOS and Linux. What changes on one shows up on the others right away.',
					pt: 'A mesma Gestus roda no navegador, no Android, no iPhone e iPad, e no Windows, macOS e Linux. O que muda em um aparece nos outros na hora.',
				},
			},
		],
		stack: ['Hono', 'D1', 'Mastra', 'Workers AI', 'Astro', 'React', 'Capacitor', 'Playwright'],
		services: ['platforms', 'agents', 'data'],
		url: 'https://gestus.app.br',
		image: 'gestus',
		hero: 5,
	},
	{
		slug: 'rubrion-plus',
		name: { en: 'Rubrion Plus', pt: 'Rubrion Plus' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Booking for small businesses', pt: 'Agendamento para pequenos negócios' },
		summary: {
			en: 'Booking, a home page and a WhatsApp assistant for small businesses: one product for each kind of business, with no commission per appointment.',
			pt: 'Agendamento, página própria e assistente no WhatsApp para pequenos negócios: um produto para cada tipo de negócio, sem comissão por atendimento.',
		},
		problem: {
			en: 'Barbershops, studios and salons run on WhatsApp and paper, and booking apps take a cut of every appointment.',
			pt: 'Barbearias, estúdios e salões funcionam no WhatsApp e no papel, e os apps de agendamento ficam com uma parte de cada atendimento.',
		},
		built: {
			en: 'One engine and one database behind a family of products, each with its own domain, brand and words: clients book from the business’s link, the business runs everything from the phone. Bookings run inside a Durable Object per business, so two clients never take the same slot. The first two niches are barbershops and tattoo studios.',
			pt: 'Um só motor e um só banco por trás de uma família de produtos, cada um com domínio, marca e vocabulário próprios: o cliente agenda pelo link do negócio, e o negócio faz tudo pelo celular. Os agendamentos rodam num Durable Object por negócio, então dois clientes nunca pegam o mesmo horário. Os dois primeiros nichos são barbearias e estúdios de tatuagem.',
		},
		details: [
			{
				title: { en: 'One engine, a pack per trade', pt: 'Um motor, um pacote por ramo' },
				text: {
					en: 'Everything that differs between trades sits in one pack: domain, brand, vocabulary, starter services and hours, page theme and which features are on. A barbershop opens with a 30-minute cut and a 60-minute cut and beard; a tattoo studio opens with a free consultation, a small tattoo and a 3-hour session.',
					pt: 'Tudo o que muda de um ramo para outro fica em um pacote: domínio, marca, vocabulário, serviços e horários iniciais, tema da página e quais recursos estão ligados. A barbearia começa com corte de 30 minutos e corte e barba de 60; o estúdio de tatuagem começa com avaliação grátis, tattoo pequena e sessão de 3 horas.',
				},
			},
			{
				title: { en: 'Why two clients never get the same slot', pt: 'Por que dois clientes nunca pegam o mesmo horário' },
				text: {
					en: 'Each business has its own Durable Object on Cloudflare, with its own SQLite database. Checking for an overlap and writing the booking happen in one synchronous step inside it, so the second request sees the first one’s booking.',
					pt: 'Cada negócio tem o próprio Durable Object na Cloudflare, com o próprio banco SQLite. Conferir se há conflito e gravar o agendamento acontecem em um único passo síncrono dentro dele, então o segundo pedido já enxerga o agendamento do primeiro.',
				},
			},
			{
				title: { en: 'Where it runs', pt: 'Onde roda' },
				text: {
					en: 'barbearia.plus and tattoo.plus are served by the same Worker. Each business gets its own address under its product’s domain.',
					pt: 'barbearia.plus e tattoo.plus são atendidos pelo mesmo Worker. Cada negócio ganha o próprio endereço no domínio do produto.',
				},
			},
		],
		stack: ['Astro', 'React', 'D1', 'Durable Objects', 'Drizzle', 'AbacatePay', 'Capacitor'],
		services: ['products', 'platforms'],
		url: 'https://plus.rubrion.ai',
		image: 'rubrion-plus',
		parts: ['barbearia-plus', 'tattoo-plus'],
		family: true,
	},
	{
		slug: 'barbearia-plus',
		name: { en: 'Barbearia Plus', pt: 'Barbearia Plus' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Booking and finances for barbershops', pt: 'Agenda e finanças para barbearias' },
		summary: {
			en: 'Online booking, a home page and a WhatsApp assistant for barbershops, with no commission per cut. Part of Rubrion Plus.',
			pt: 'Agenda online, página própria e assistente no WhatsApp para barbearias, sem comissão por corte. Parte do Rubrion Plus.',
		},
		problem: {
			en: 'Barbershops juggle bookings over WhatsApp and paper, and booking apps take a cut of every haircut.',
			pt: 'Barbearias equilibram agendamentos entre WhatsApp e papel, e os apps de agendamento ficam com uma parte de cada corte.',
		},
		built: {
			en: 'One Worker serves every niche of the Rubrion Plus family: each business gets a booking page at its own link, a WhatsApp attendant that books times, Google Calendar sync, a walk-in queue checked by location, and finances per professional (receipts, tips, commission or chair rent, card fees, reports and CSV). Bookings run inside a Durable Object per business, so two clients never take the same slot. Free to start; Pro through AbacatePay.',
			pt: 'Um só Worker atende todos os nichos da família Rubrion Plus: cada negócio ganha uma página de agendamento no próprio link, um atendente no WhatsApp que marca horários, sincronia com o Google Agenda, fila por ordem de chegada conferida pela localização e finanças por profissional (recebimentos, gorjetas, comissão ou aluguel de cadeira, taxas de cartão, relatórios e CSV). Os agendamentos rodam num Durable Object por negócio, então dois clientes nunca pegam o mesmo horário. Grátis para começar; Pro pelo AbacatePay.',
		},
		details: [
			{
				title: { en: 'Walk-in days', pt: 'Dias de ordem de chegada' },
				text: {
					en: 'One switch turns the booking page into a queue. New bookings stop online and on WhatsApp, the ones already made stay, and clients join from their phone only when they are at the shop: the server checks the distance once, within 50 to 300 metres set by the shop, and never stores the location. The queue shows an estimated wait for the chosen barber or for whoever is free first.',
					pt: 'Uma chave transforma a página de agendamento em fila. Novos agendamentos param no site e no WhatsApp, os já marcados continuam, e o cliente entra pelo celular só quando está na barbearia: o servidor confere a distância uma vez, dentro de 50 a 300 metros definidos pela barbearia, e nunca guarda a localização. A fila mostra a espera estimada para o barbeiro escolhido ou para quem ficar livre primeiro.',
				},
			},
			{
				title: { en: 'Paying each barber', pt: 'Quanto pagar a cada barbeiro' },
				text: {
					en: 'Each barber is on commission, with exceptions per service, on chair rent by week or month, or on no split. Tips always go to the barber. Card fees are paid by the shop or taken off before the commission. The report shows what the shop keeps after fees, team and expenses, and how much to pay each person.',
					pt: 'Cada barbeiro fica em comissão, com exceções por serviço, em aluguel de cadeira por semana ou mês, ou sem divisão. A gorjeta é sempre do barbeiro. As taxas de cartão ficam com a barbearia ou saem antes da comissão. O relatório mostra o que sobra para a barbearia depois de taxas, equipe e despesas, e quanto pagar a cada um.',
				},
			},
			{
				title: { en: 'Free and Pro', pt: 'Grátis e Pro' },
				text: {
					en: 'Free covers bookings, a team of up to 3, taking payments and the day’s totals. Pro adds periods and reports, pay settings, expenses, CSV, the WhatsApp attendant and a team of up to 10.',
					pt: 'O grátis cobre agendamentos, equipe de até 3, registrar recebimentos e os totais do dia. O Pro acrescenta períodos e relatórios, regras de pagamento, despesas, CSV, o atendente no WhatsApp e equipe de até 10.',
				},
			},
		],
		stack: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Durable Objects', 'AbacatePay'],
		services: ['products', 'platforms'],
		url: 'https://barbearia.plus',
		image: 'barbearia-plus',
		hero: 8,
	},
	{
		slug: 'tattoo-plus',
		name: { en: 'Tattoo Plus', pt: 'Tattoo Plus' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Booking and deposits for tattoo studios', pt: 'Agenda e sinal para estúdios de tatuagem' },
		summary: {
			en: 'Session and consultation booking, a portfolio page and a WhatsApp assistant for tattoo studios, with Pix deposits that hold each session. Part of Rubrion Plus.',
			pt: 'Agenda de sessões e consultas, página de portfólio e assistente no WhatsApp para estúdios de tatuagem, com sinal via Pix que reserva cada sessão. Parte do Rubrion Plus.',
		},
		problem: {
			en: 'Long sessions booked without a deposit turn into no-shows, and collecting deposits by hand eats the artist’s time.',
			pt: 'Sessões longas marcadas sem sinal viram faltas, e cobrar sinal à mão consome o tempo do tatuador.',
		},
		built: {
			en: 'Same engine as Barbearia Plus, with a tattoo pack: sessions instead of cuts, and Pix deposits (BR Code with the exact amount, no payment provider or fee). Unpaid holds expire and free the time; the studio confirms the deposit on the agenda and it counts as a receipt.',
			pt: 'O mesmo motor do Barbearia Plus, com o pacote de tatuagem: sessões em vez de cortes e sinal via Pix (BR Code com o valor exato, sem intermediário nem taxa). Reservas não pagas expiram e liberam o horário; o estúdio confirma o sinal na agenda e ele conta como recebimento.',
		},
		details: [
			{
				title: { en: 'How the deposit works', pt: 'Como funciona o sinal' },
				text: {
					en: 'The studio sets its own Pix key, a percentage of the session or a fixed amount, and a deadline of 1, 2, 6, 12 or 24 hours. When a client books, the time is held and they see the amount, the deadline, a QR code and a Pix code to copy. The money goes straight to the studio’s account.',
					pt: 'O estúdio define a própria chave Pix, uma porcentagem da sessão ou um valor fixo, e um prazo de 1, 2, 6, 12 ou 24 horas. Quando o cliente agenda, o horário fica reservado e ele vê o valor, o prazo, um QR code e um código Pix para copiar. O dinheiro vai direto para a conta do estúdio.',
				},
			},
			{
				title: { en: 'Paid, or free again', pt: 'Pago, ou livre de novo' },
				text: {
					en: 'The studio gets a WhatsApp notice that a deposit is pending and taps “deposit received” when the Pix arrives. That confirms the session, sends it to Google Calendar and leaves only the rest to charge on the day. If nobody pays by the deadline, the time opens up again.',
					pt: 'O estúdio recebe um aviso no WhatsApp de que há sinal pendente e toca em “Sinal recebido” quando o Pix cai. Isso confirma a sessão, manda para o Google Agenda e deixa só o restante para cobrar no dia. Se ninguém paga até o prazo, o horário volta a ficar livre.',
				},
			},
			{
				title: { en: 'Made for sessions', pt: 'Feito para sessões' },
				text: {
					en: 'Free consultations ask for no deposit. The WhatsApp attendant asks for the idea, the size and the place on the body, quotes only prices the studio has listed, and sends custom work to a consultation.',
					pt: 'Avaliações grátis não pedem sinal. O atendente no WhatsApp pergunta a ideia, o tamanho e o local do corpo, só informa preços que o estúdio cadastrou e manda arte personalizada para uma avaliação.',
				},
			},
		],
		stack: ['Astro', 'React', 'Cloudflare Workers', 'D1', 'Durable Objects', 'AbacatePay'],
		services: ['products', 'platforms'],
		url: 'https://tattoo.plus',
		image: 'tattoo-plus',
		hero: 9,
	},
	{
		slug: 'equanime',
		name: { en: 'Equânime', pt: 'Equânime' },
		credit: 'rubrion',
		type: 'saas',
		kind: { en: 'Conflict checks for academic boards', pt: 'Análise de conflito em bancas acadêmicas' },
		summary: {
			en: 'Register a board, collect each member’s Lattes CV, apply the conflict rules and download a PDF report.',
			pt: 'Cadastre a banca, colete o currículo Lattes de cada membro, aplique as regras de conflito e baixe um relatório em PDF.',
		},
		problem: {
			en: 'Checking every pair of examiners for co-authorship and shared affiliations was hours of manual cross-reading.',
			pt: 'Conferir cada par de avaliadores em busca de coautoria e vínculos em comum eram horas de leitura cruzada manual.',
		},
		built: {
			en: 'A Worker API driving a durable Workflow: Lattes XML uploads or a private collector, deterministic rules and PDF reports in R2; a web app with Google sign-in; and the Análise de Banca agent, built on our Beholder and mastra-cloudflare libraries, which runs an analysis from a chat on rubry.ai or OpenWebUI and keeps each person’s analyses apart.',
			pt: 'Uma API em Worker que dispara um Workflow durável: envio do XML do Lattes ou um coletor privado, regras determinísticas e relatórios em PDF no R2; um app web com login Google; e o agente Análise de Banca, feito com nossas bibliotecas Beholder e mastra-cloudflare, que roda uma análise a partir de um chat no rubry.ai ou no OpenWebUI e mantém as análises de cada pessoa separadas.',
		},
		stack: ['Cloudflare Workflows', 'D1', 'R2', 'Beholder', 'Mastra'],
		services: ['data', 'agents'],
		url: 'https://equanime.rubrion.ai',
		image: 'equanime',
		repo: 'https://github.com/rubenszinho/equanime',
	},
	{
		slug: 'mastra-cloudflare',
		name: { en: 'Mastra on Cloudflare', pt: 'Mastra na Cloudflare' },
		credit: 'rubrion',
		type: 'library',
		kind: { en: 'Open-source agent library, on npm', pt: 'Biblioteca de agentes de código aberto, no npm' },
		summary: {
			en: 'Mastra agents on Cloudflare Workers without the boilerplate: an OpenAI-compatible agent server with routing, memory in D1 and model helpers. npm install @rubrion/mastra-cloudflare; it powers rubry.ai and the rubry template.',
			pt: 'Agentes Mastra nos Workers da Cloudflare sem código repetitivo: um servidor de agentes compatível com a OpenAI, com roteamento, memória no D1 e utilitários de modelo. npm install @rubrion/mastra-cloudflare; é a base do rubry.ai e do template rubry.',
		},
		problem: {
			en: 'Most agent stacks assume a server running all day, and every project rewrites the same API, routing and memory glue.',
			pt: 'A maioria das stacks de agentes pressupõe um servidor ligado o dia todo, e cada projeto reescreve a mesma cola de API, roteamento e memória.',
		},
		built: {
			en: 'One package: agents as config, an OpenAI-compatible server with real streaming and a planner that splits a request across agents, Mastra memory on D1, and Workers AI or any OpenAI-compatible model, with extra headers for remote agents. Since 0.2, how many agents a request may use and how many tool rounds a reply may take are set per environment, and every reply carries its token usage. Since 0.3, opt-in tools let an agent read long files (PDF, Word, Excel, CSV) a piece at a time, browse the web and run background jobs, and each agent lists its capabilities in /v1/models. GPL-3.0, published on npm as @rubrion/mastra-cloudflare; reference at docs.rubry.ai/library.',
			pt: 'Um pacote: agentes como configuração, um servidor compatível com a OpenAI com streaming de verdade e um planejador que divide um pedido entre agentes, memória Mastra no D1, e Workers AI ou qualquer modelo compatível com a OpenAI, com cabeçalhos extras para agentes remotos. Desde a 0.2, quantos agentes um pedido pode usar e quantas rodadas de ferramentas uma resposta pode fazer são definidos por ambiente, e toda resposta traz o uso de tokens. Desde a 0.3, ferramentas opcionais deixam um agente ler arquivos longos (PDF, Word, Excel, CSV) aos poucos, navegar na web e rodar tarefas em segundo plano, e cada agente lista suas capacidades em /v1/models. GPL-3.0, publicado no npm como @rubrion/mastra-cloudflare; referência em docs.rubry.ai/library.',
		},
		stack: ['Mastra', 'Cloudflare Workers', 'Workers AI', 'D1', 'TypeScript'],
		services: ['agents'],
		url: 'https://www.npmjs.com/package/@rubrion/mastra-cloudflare',
		repo: 'https://github.com/rubrion/mastra-cloudflare',
		image: 'mastra-cloudflare',
		video: 'agent-libraries',
	},
	{
		slug: 'beholder',
		name: { en: 'Beholder', pt: 'Beholder' },
		credit: 'rubrion',
		type: 'library',
		kind: { en: 'Open-source agent kit for in-app assistants, on npm', pt: 'Kit de agentes de código aberto para assistentes dentro do app, no npm' },
		summary: {
			en: 'An AI assistant you can drop into any Cloudflare app: an agent Worker, a gateway for your API and a React chat that streams the agent’s thinking, tool calls and answer.',
			pt: 'Um assistente de IA para colocar em qualquer app na Cloudflare: um Worker de agentes, um gateway para a sua API e um chat em React que mostra o raciocínio, as chamadas de ferramenta e a resposta do agente em tempo real.',
		},
		problem: {
			en: 'Putting an assistant inside a product means identity, tenants, budgets and a chat UI, and every app was rebuilding them around its agents.',
			pt: 'Colocar um assistente dentro de um produto envolve identidade, clientes, orçamento e uma interface de chat, e cada app reconstruía tudo isso em volta dos seus agentes.',
		},
		built: {
			en: 'Extracted from the Gestus assistant into two npm packages: @rubrion/beholder-server (createAgentWorker: Mastra agents with D1 memory, per-tenant context and token cost; createAgentGateway: Hono routes that decide who may ask, with budgets, plans and bring-your-own-key) and @rubrion/beholder-react (a floating ChatBox and a full AssistantScreen, with file attachments the agent reads through the gateway, and the Beholder mascot whose eyes follow the cursor), plus a deployable template behind Cloudflare Access. MIT.',
			pt: 'Extraído do assistente da Gestus em dois pacotes no npm: @rubrion/beholder-server (createAgentWorker: agentes Mastra com memória no D1, contexto por cliente e custo em tokens; createAgentGateway: rotas Hono que decidem quem pode perguntar, com orçamento, planos e chave própria) e @rubrion/beholder-react (um ChatBox flutuante e uma AssistantScreen de página inteira, com anexos que o agente lê pelo gateway, e o mascote Beholder, cujos olhos seguem o cursor), mais um template pronto para publicar atrás do Cloudflare Access. MIT.',
		},
		stack: ['Mastra', 'Cloudflare Workers', 'D1', 'Hono', 'React'],
		services: ['agents'],
		url: 'https://www.npmjs.com/package/@rubrion/beholder-server',
		repo: 'https://github.com/rubrion/beholder',
		image: 'beholder',
		video: 'agent-libraries',
		demo: 'https://beholder.rubrion.ai',
	},
	{
		slug: 'rubry-template',
		name: { en: 'Rubry template', pt: 'Template Rubry' },
		credit: 'rubrion',
		type: 'library',
		kind: { en: 'Open-source multi-agent template', pt: 'Template multiagente de código aberto' },
		summary: {
			en: 'Your own multi-agent assistant on Workers and Mastra: write agents and tools in TypeScript and get an OpenAI-compatible endpoint for rubry.ai, Open WebUI or your app.',
			pt: 'Seu próprio assistente multiagente nos Workers e no Mastra: escreva agentes e ferramentas em TypeScript e tenha um endpoint compatível com a OpenAI para o rubry.ai, o Open WebUI ou o seu app.',
		},
		problem: {
			en: 'An agent product needs API keys, provider settings, routing and memory before it gives its first useful answer.',
			pt: 'Um produto de agentes precisa de chaves de API, configuração de provedor, roteamento e memória antes de dar a primeira resposta útil.',
		},
		built: {
			en: 'Two Workers: a dependency-free middleware (API keys, the provider with its key encrypted, agents on or off, a settings page) and Mastra agents on @rubrion/mastra-cloudflare, with "auto" routing across up to three agents and memory in D1. Runs on Workers AI with no model keys, or any OpenAI-compatible provider. A public example runs at example.rubry.ai. GPL-3.0.',
			pt: 'Dois Workers: um middleware sem dependências (chaves de API, o provedor com a chave criptografada, agentes ligados ou desligados, uma página de configurações) e agentes Mastra sobre @rubrion/mastra-cloudflare, com roteamento "auto" entre até três agentes e memória no D1. Roda no Workers AI sem chaves de modelo, ou em qualquer provedor compatível com a OpenAI. Um exemplo público roda em example.rubry.ai. GPL-3.0.',
		},
		stack: ['Mastra', 'Cloudflare Workers', 'Workers AI', 'D1', 'TypeScript'],
		services: ['agents'],
		url: 'https://docs.rubry.ai',
		repo: 'https://github.com/rubrion/rubry',
		image: 'rubry-template',
	},
	{
		slug: 'avilink',
		name: { en: 'Avilink', pt: 'Avilink' },
		credit: 'sennatech',
		type: 'saas',
		kind: { en: 'Farm management, mobile + web', pt: 'Gestão de granjas, mobile + web' },
		summary: {
			en: 'Field teams log flocks, vaccines and medication on their phones, online or off.',
			pt: 'Equipes de campo registram lotes, vacinas e medicações no celular, com ou sem internet.',
		},
		problem: {
			en: 'Paper records on the farm reached the office days late, with inconsistent catalogues.',
			pt: 'Registros em papel chegavam ao escritório dias depois, com catálogos inconsistentes.',
		},
		built: {
			en: 'A Flutter app with a reactive offline cache, a curated vaccine and medication catalogue, a backend and a web admin on Cloudflare.',
			pt: 'Um app Flutter com cache offline reativo, catálogo curado de vacinas e medicamentos, backend e painel web na Cloudflare.',
		},
		stack: ['Flutter', 'BLoC', 'Cloudflare', 'Codemagic'],
		services: ['platforms'],
		url: 'https://app.avilink.com.br',
		image: 'avilink',
	},
	{
		slug: 'bccc',
		name: { en: 'BCCC', pt: 'BCCC' },
		credit: 'sennatech',
		type: 'site',
		kind: { en: 'Brazil-Canada Chamber of Commerce', pt: 'Câmara de Comércio Brasil-Canadá' },
		summary: {
			en: 'Events, membership, news and resources for the Brazil-Canada Chamber of Commerce, in English, Portuguese and French.',
			pt: 'Eventos, associação, notícias e materiais da Câmara de Comércio Brasil-Canadá, em inglês, português e francês.',
		},
		problem: {
			en: 'An outdated site in one language couldn’t serve members across two countries.',
			pt: 'Um site antigo em um só idioma não atendia associados de dois países.',
		},
		built: {
			en: 'A static Astro site on a Worker with three languages, events, news and resources managed by the team in Sanity CMS, content migrated from the old site, and structured data.',
			pt: 'Um site estático em Astro num Worker com três idiomas, eventos, notícias e materiais geridos pela equipe no Sanity CMS, conteúdo migrado do site antigo e dados estruturados.',
		},
		stack: ['Astro', 'Sanity CMS', 'Cloudflare Workers'],
		services: ['sites'],
		url: 'https://bccc.rubrion.ai',
		image: 'bccc',
		hero: 10,
	},
	{
		slug: 'bioexame',
		name: { en: 'Bioexame', pt: 'Bioexame' },
		credit: 'rubrion',
		type: 'site',
		kind: { en: 'Clinical laboratory, São João del-Rei', pt: 'Laboratório clínico, São João del-Rei' },
		summary: {
			en: 'Site and patient portal for a clinical lab: guided onboarding and secure online results.',
			pt: 'Site e portal do paciente de um laboratório clínico: cadastro guiado e resultados on-line com segurança.',
		},
		problem: {
			en: 'Patients had to collect their results in person, and the lab’s site said little about its services.',
			pt: 'Os pacientes precisavam buscar os resultados no balcão, e o site do laboratório dizia pouco sobre os serviços.',
		},
		built: {
			en: 'A clean homepage for the brand, services and contacts; guided onboarding so patients register and start using the portal; and a results area where they view and download their lab results securely.',
			pt: 'Uma página inicial clara com marca, serviços e contatos; um cadastro guiado para o paciente começar a usar o portal; e uma área de resultados onde ele vê e baixa os exames com segurança.',
		},
		stack: ['Web portal', 'Patient onboarding', 'Secure results'],
		services: ['platforms', 'sites'],
		url: 'https://exame.bio',
		image: 'bioexame',
	},
	{
		slug: 'acme-business-template',
		name: { en: 'Acme Advisory', pt: 'Acme Advisory' },
		credit: 'rubrion',
		type: 'site',
		kind: { en: 'Consultancy website template', pt: 'Template de site para consultorias' },
		summary: {
			en: 'A bilingual one-page business site with a product page, shown as the fictional Acme Advisory.',
			pt: 'Um site empresarial bilíngue de uma página com página de produto, apresentado como a fictícia Acme Advisory.',
		},
		problem: {
			en: 'Consultancies need a credible, fast site with lead capture, without starting from a blank page each time.',
			pt: 'Consultorias precisam de um site rápido e confiável que capte contatos, sem começar do zero a cada vez.',
		},
		built: {
			en: 'An Astro site on a Cloudflare Worker in English and Portuguese, with a wave page transition, a HubSpot-ready lead form with Turnstile, a newsletter signup and generated placeholder art, so every string, colour and image can be swapped per client.',
			pt: 'Um site em Astro num Worker da Cloudflare, em português e inglês, com transição de página em onda, formulário de contato pronto para HubSpot com Turnstile, newsletter e arte gerada, para trocar textos, cores e imagens por cliente.',
		},
		stack: ['Astro', 'Cloudflare Workers', 'HubSpot', 'Turnstile'],
		services: ['sites'],
		url: 'https://acme.rubrion.ai',
		image: 'acme',
	},
];

export const kinds: Record<Kind, L> = {
	saas: { en: 'SaaS', pt: 'SaaS' },
	site: { en: 'Websites & portals', pt: 'Sites e portais' },
	library: { en: 'Libraries', pt: 'Bibliotecas' },
};

/** The home page's examples per service: Rubrion's own work only (see ownWork). */
export const serviceCases: Record<Service, string[]> = {
	platforms: ['gestus', 'curriclean', 'bioexame'],
	agents: ['rubry', 'brad', 'beholder'],
	data: ['rubrion-harvest', 'equanime', 'gestus'],
	sites: ['advogue', 'vet-clinic-template', 'mondesa'],
	products: ['edgeletter', 'barbearia-plus', 'tattoo-plus'],
};

/** The catalogue and the counts: everything but showcases of other entries. */
// A family (Rubrion Plus) is listed along with its products; a plain showcase
// (the agent libraries) is listed only through its parts.
export const catalogWork = work.filter((w) => w.family || !w.parts);
/** The home page shows only Rubrion's own work: consulting builds stay in /work. */
export const ownWork = work.filter((w) => w.credit === 'rubrion');
/** The home hero and grid: Rubrion's featured work, in hero order. */
export const heroWork = ownWork.filter((w) => w.hero !== undefined && w.image).sort((a, b) => a.hero! - b.hero!);
