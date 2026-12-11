import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Servico } from '../../models/servico.model';

@Component({
  selector: 'app-services',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {

  servicos: Servico[] = [
    {
      id: 1,
      nome: 'Sistemas web sob medida',
      descricao: 'Aplicativos web que podem combinar um site público com um painel administrativo para gerenciar o conteúdo e a operação do seu negócio.',
      idealPara: 'Imobiliárias, gestão de frotas, empréstimos, clínicas e almoxarifados',
      destaques: [
        'Sites imobiliários com imóveis e terrenos à venda ou para locação',
        'Painel administrativo para cadastrar imóveis e configurar o conteúdo do site',
        'Sistemas para frotas, cobranças, estoque, clínicas e orçamentos',
      ],
      icone: 'assets/images/wallpaper-asg-banner.webp',
    },
    {
      id: 2,
      nome: 'Sites e landing pages',
      descricao: 'Sites institucionais e páginas profissionais, responsivos e preparados para apresentar seus serviços e atrair clientes.',
      idealPara: 'Empresas, profissionais e novos produtos',
      destaques: [
        'Design adaptado à identidade da sua marca',
        'Experiência otimizada para celular e computador',
        'Performance e acessibilidade desde o início',
      ],
      icone: 'assets/images/imagem-web.webp',
    },
    {
      id: 3,
      nome: 'Consultoria de UI/UX',
      descricao: 'Melhoramos sua interface para aumentar clareza, confiança e conversão.',
      idealPara: 'Quando a interface está “ok”, mas não converte',
      destaques: [
        'Diagnóstico + sugestões objetivas (quick wins)',
        'Padronização visual (UI kit / design system)',
        'Ajustes de fluxo: menos atrito, mais ação',
      ],
      icone: 'assets/images/imagem-ui-ux.jpg',
    },
    {
      id: 4,
      nome: 'SEO e Performance',
      descricao: 'Aprimoramos visibilidade e velocidade para você ganhar tráfego e leads.',
      idealPara: 'Quando o site carrega lento ou não aparece no Google',
      destaques: [
        'Core Web Vitals e otimização de assets',
        'SEO técnico (meta, headings, indexação)',
        'Medição com eventos e relatórios básicos',
      ],
      icone: 'assets/images/icone-para-otimizacao-de-motores.jpg',
    }
  ];

}
