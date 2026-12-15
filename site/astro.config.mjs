// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLlmsTxt from 'starlight-llms-txt';
import mermaid from 'astro-mermaid';

// Central de Ajuda do altacs.
export default defineConfig({
	site: 'https://docs.altacs.altsistemas.com.br',
	integrations: [
		mermaid({
			theme: 'base',
			autoTheme: false,
			mermaidConfig: {
				themeVariables: {
					primaryColor: '#e3e9fb',
					primaryBorderColor: '#4666d6',
					primaryTextColor: '#0d152f',
					secondaryColor: '#f6f8fb',
					tertiaryColor: '#e6f7f1',
					lineColor: '#656c82',
					fontFamily: 'Inter, system-ui, sans-serif',
					fontSize: '15px',
				},
				flowchart: { padding: 12, nodeSpacing: 40, rankSpacing: 50 },
			},
		}),
		starlight({
			title: 'altacs',
			description:
				'Central de Ajuda do altacs: gestão remota dos equipamentos dos seus clientes, do painel do parque à API.',
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Português (Brasil)', lang: 'pt-BR' },
			},
			customCss: ['./src/styles/custom.css'],
			plugins: [starlightImageZoom(), starlightLlmsTxt()],
			lastUpdated: true,
			pagination: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			social: [
				{ icon: 'external', label: 'Acessar o altacs', href: 'https://altacs.altsistemas.com.br' },
			],
			sidebar: [
				{ label: 'Apresentação do altacs', link: '/acs-tr069-para-provedores/' },
				{
					label: 'Comece aqui',
					items: [{ autogenerate: { directory: 'comece-aqui' } }],
				},
				{
					label: 'Recursos que dão resultado',
					items: [{ autogenerate: { directory: 'recursos' } }],
				},
				{
					label: 'Operação do parque',
					items: [{ autogenerate: { directory: 'operacao' } }],
				},
				{
					label: 'Ficha do CPE',
					items: [{ autogenerate: { directory: 'ficha-do-cpe' } }],
					collapsed: true,
				},
				{
					label: 'Alertas e avisos',
					items: [{ autogenerate: { directory: 'alertas-e-avisos' } }],
					collapsed: true,
				},
				{
					label: 'Administração',
					items: [{ autogenerate: { directory: 'administracao' } }],
					collapsed: true,
				},
				{
					label: 'Integrações e API',
					items: [{ autogenerate: { directory: 'integracoes' } }],
					collapsed: true,
				},
				{
					label: 'Solução de problemas',
					items: [{ autogenerate: { directory: 'problemas' } }],
					collapsed: true,
				},
				{
					label: 'Novidades',
					link: '/novidades/',
				},
			],
		}),
	],
});
