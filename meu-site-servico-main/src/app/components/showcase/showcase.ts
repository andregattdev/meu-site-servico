import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-showcase',
  imports: [MatIconModule],
  templateUrl: './showcase.html',
  styleUrl: './showcase.scss',
})
export class Showcase {
  readonly projects = [
    {
      number: '01',
      title: 'Gestão de frotas',
      category: 'Operação e transporte',
      description: 'Acompanhe veículos, motoristas, rotas e ocorrências em uma plataforma pensada para a rotina da sua frota.',
      icon: 'local_shipping',
      accent: 'blue',
      features: ['Veículos e motoristas', 'Rotas e paradas', 'Acesso pelo celular'],
    },
    {
      number: '02',
      title: 'Almoxarifado e ferramentas',
      category: 'Estoque e equipe',
      description: 'Organize ferramentas, colaboradores e retiradas. Consulte quantidades e histórico de movimentações com clareza.',
      icon: 'inventory_2',
      accent: 'orange',
      features: ['Cadastro de ferramentas', 'Retiradas por colaborador', 'Histórico de movimentações'],
    },
    {
      number: '03',
      title: 'Orçamentos e serviços',
      category: 'Propostas comerciais',
      description: 'Crie orçamentos, acompanhe clientes e serviços e mantenha suas propostas organizadas em um só lugar.',
      icon: 'request_quote',
      accent: 'green',
      features: ['Clientes e propostas', 'Acompanhamento de serviços', 'Exportação e documentos'],
    },
    {
      number: '04',
      title: 'Gestão imobiliária',
      category: 'Imóveis e relacionamento',
      description: 'Centralize imóveis, clientes, visitas e negociações para acompanhar cada oportunidade do primeiro contato ao fechamento.',
      icon: 'apartment',
      accent: 'violet',
      features: ['Imóveis e clientes', 'Agenda de visitas', 'Funil de negociações'],
    },
  ];
}
