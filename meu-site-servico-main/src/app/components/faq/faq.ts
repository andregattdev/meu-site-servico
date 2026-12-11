import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-faq',
  imports: [CommonModule, MatExpansionModule, MatIconModule],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {

  faqs = [
    {
      pergunta: 'Que tipo de projeto vocês desenvolvem?',
      resposta: 'Criamos sites para apresentar empresas e sistemas web personalizados para organizar processos, como gestão de frotas, estoque, orçamentos e operações imobiliárias.'
    },
    {
      pergunta: 'Como funciona o orçamento?',
      resposta: 'Cada orçamento é feito de acordo com o que seu projeto precisa. Conte sua ideia pelo formulário de contato para conversarmos sobre o escopo e prepararmos uma proposta.'
    },
    {
      pergunta: 'Quanto tempo leva para concluir um projeto?',
      resposta: 'O prazo depende do escopo, das funcionalidades e dos materiais envolvidos. Depois de entendermos sua necessidade, alinhamos as etapas e o cronograma antes de começar.'
    },
    {
      pergunta: 'Os sites funcionam em celulares e tablets?',
      resposta: 'Sim. Os projetos são desenvolvidos para se adaptar a diferentes tamanhos de tela, incluindo celulares, tablets e computadores.'
    },
    {
      pergunta: 'Posso pedir alterações ou suporte depois da entrega?',
      resposta: 'Sim. Podemos conversar sobre ajustes, melhorias e suporte após a entrega. As necessidades são avaliadas conforme o tipo de projeto.'
    }
  ];

}
