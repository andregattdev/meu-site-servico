import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-mission-values',
  imports: [MatIconModule],
  templateUrl: './mission-values.html',
  styleUrl: './mission-values.scss',
})
export class MissionValues {
  values = [
    {
      icon: 'lightbulb',
      title: 'Inovação',
      description: 'Buscar continuamente novas maneiras de resolver problemas.',
    },
    {
      icon: 'handshake',
      title: 'Compromisso',
      description: 'Entregar soluções com responsabilidade e dedicação.',
    },
    {
      icon: 'forum',
      title: 'Transparência',
      description: 'Construir relações honestas e duradouras com os clientes.',
    },
    {
      icon: 'person',
      title: 'Foco no cliente',
      description: 'Entender as necessidades reais de cada negócio.',
    },
    {
      icon: 'verified_user',
      title: 'Qualidade',
      description: 'Priorizar segurança, usabilidade e confiabilidade.',
    },
  ];
}
