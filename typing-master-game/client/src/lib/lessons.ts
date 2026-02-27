export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  exercises: Exercise[];
  tips: string[];
}

export interface Exercise {
  id: string;
  type: 'home-row' | 'top-row' | 'bottom-row' | 'numbers' | 'symbols' | 'words' | 'sentences';
  text: string;
  instructions: string;
  difficulty: number;
}

export const lessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Posição Inicial - Fileira Home',
    description: 'Aprenda a posição correta das mãos no teclado. A fileira home é a base de toda digitação rápida.',
    level: 'beginner',
    tips: [
      'Coloque os dedos indicadores nos pequenos saliências das teclas F e J',
      'Mantenha os pulsos retos e os cotovelos próximos ao corpo',
      'Descanse os dedos nas teclas: A S D F (esquerda) e J K L ; (direita)',
      'Não olhe para o teclado - use apenas o tato',
    ],
    exercises: [
      {
        id: 'ex-1-1',
        type: 'home-row',
        text: 'fff jjj fff jjj fff jjj',
        instructions: 'Pratique alternando entre os dedos indicadores. Pressione F com a mão esquerda, depois J com a mão direita.',
        difficulty: 1,
      },
      {
        id: 'ex-1-2',
        type: 'home-row',
        text: 'asdf jkl; asdf jkl; asdf jkl;',
        instructions: 'Digite a fileira home completa. Mantenha um ritmo constante e não se preocupe com velocidade.',
        difficulty: 2,
      },
      {
        id: 'ex-1-3',
        type: 'home-row',
        text: 'dad sad fad lad jag lag sad dad fad lad jag lag',
        instructions: 'Combine as letras da fileira home para formar palavras simples.',
        difficulty: 3,
      },
    ],
  },
  {
    id: 'lesson-2',
    title: 'Fileira Superior',
    description: 'Expanda suas habilidades com as teclas da fileira superior do teclado.',
    level: 'beginner',
    tips: [
      'Use os mesmos dedos que você usa na fileira home',
      'Mantenha os dedos na fileira home quando não estiver digitando',
      'Pratique o movimento de alcance sem olhar para o teclado',
      'Comece lentamente e aumente a velocidade gradualmente',
    ],
    exercises: [
      {
        id: 'ex-2-1',
        type: 'top-row',
        text: 'ttt yyy ttt yyy ttt yyy',
        instructions: 'Pratique as teclas T e Y, que são alcançadas pelos dedos indicadores.',
        difficulty: 1,
      },
      {
        id: 'ex-2-2',
        type: 'top-row',
        text: 'try try try try try try',
        instructions: 'Combine T, R e Y em uma palavra comum.',
        difficulty: 2,
      },
      {
        id: 'ex-2-3',
        type: 'top-row',
        text: 'art rat tar tray gray pray stay',
        instructions: 'Digite palavras que usam a fileira superior e a fileira home.',
        difficulty: 3,
      },
    ],
  },
  {
    id: 'lesson-3',
    title: 'Fileira Inferior',
    description: 'Complete seu conhecimento do teclado com a fileira inferior.',
    level: 'beginner',
    tips: [
      'A fileira inferior é mais difícil de alcançar - pratique com paciência',
      'Use os mesmos dedos que você usa para a fileira home',
      'Mantenha os pulsos retos para evitar lesões por esforço repetitivo',
      'Faça pausas frequentes durante o treinamento',
    ],
    exercises: [
      {
        id: 'ex-3-1',
        type: 'bottom-row',
        text: 'vvv mmm vvv mmm vvv mmm',
        instructions: 'Pratique as teclas V e M com os dedos indicadores.',
        difficulty: 1,
      },
      {
        id: 'ex-3-2',
        type: 'bottom-row',
        text: 'van man van man van man',
        instructions: 'Digite palavras simples com as letras da fileira inferior.',
        difficulty: 2,
      },
      {
        id: 'ex-3-3',
        type: 'bottom-row',
        text: 'brave calm dance flame grave shame slave',
        instructions: 'Digite palavras mais complexas que combinam todas as fileiras.',
        difficulty: 3,
      },
    ],
  },
  {
    id: 'lesson-4',
    title: 'Números e Símbolos',
    description: 'Aprenda a digitar números e símbolos comuns com eficiência.',
    level: 'intermediate',
    tips: [
      'Os números estão na fileira superior - use os mesmos dedos que para as letras',
      'Pratique a sequência de números antes de combiná-los com letras',
      'Símbolos geralmente requerem a tecla Shift - pratique a combinação',
      'Desenvolva a memória muscular para os símbolos mais comuns',
    ],
    exercises: [
      {
        id: 'ex-4-1',
        type: 'numbers',
        text: '123 456 789 0 123 456 789 0',
        instructions: 'Digite a sequência de números da esquerda para a direita.',
        difficulty: 2,
      },
      {
        id: 'ex-4-2',
        type: 'symbols',
        text: '!@#$%^&*() !@#$%^&*()',
        instructions: 'Digite símbolos comuns usando a tecla Shift.',
        difficulty: 3,
      },
      {
        id: 'ex-4-3',
        type: 'numbers',
        text: 'Endereço: Rua 123, Apt 456, CEP 78901-234',
        instructions: 'Digite um endereço que mistura letras, números e símbolos.',
        difficulty: 4,
      },
    ],
  },
  {
    id: 'lesson-5',
    title: 'Palavras Comuns',
    description: 'Pratique com palavras do dia a dia para aumentar sua velocidade e precisão.',
    level: 'intermediate',
    tips: [
      'Foque em palavras que você usa frequentemente',
      'Não tente memorizar - deixe seus dedos aprenderem o padrão',
      'Leia o texto antes de começar a digitar',
      'Mantenha um ritmo constante mesmo que cometa erros',
    ],
    exercises: [
      {
        id: 'ex-5-1',
        type: 'words',
        text: 'the and for are but not you all can her was one our out day get has him his how its may new now old see way who boy did its let put say she too use',
        instructions: 'Digite as 50 palavras mais comuns em inglês (adaptadas para português).',
        difficulty: 2,
      },
      {
        id: 'ex-5-2',
        type: 'words',
        text: 'gato cão casa árvore livro mesa cadeira janela porta telefone computador teclado mouse tela internet navegador email mensagem',
        instructions: 'Digite palavras do dia a dia em português.',
        difficulty: 3,
      },
    ],
  },
  {
    id: 'lesson-6',
    title: 'Frases e Parágrafos',
    description: 'Pratique com frases e parágrafos completos para melhorar sua velocidade e compreensão.',
    level: 'advanced',
    tips: [
      'Leia a frase inteira antes de começar',
      'Mantenha a concentração e evite distrações',
      'Não se preocupe com erros - continue digitando',
      'Revise seus erros após completar o exercício',
    ],
    exercises: [
      {
        id: 'ex-6-1',
        type: 'sentences',
        text: 'O gato subiu na árvore. O cão correu no jardim. A casa é grande e bonita.',
        instructions: 'Digite frases simples em português.',
        difficulty: 3,
      },
      {
        id: 'ex-6-2',
        type: 'sentences',
        text: 'A digitação rápida é uma habilidade valiosa no mundo digital. Com prática consistente, você pode melhorar significativamente sua velocidade e precisão. Lembre-se de manter a postura correta e fazer pausas frequentes.',
        instructions: 'Digite um parágrafo completo com múltiplas frases.',
        difficulty: 4,
      },
      {
        id: 'ex-6-3',
        type: 'sentences',
        text: 'A tecnologia transformou a forma como trabalhamos e nos comunicamos. Hoje, a capacidade de digitar rapidamente é essencial em praticamente todas as profissões. Desde programadores até jornalistas, a digitação eficiente economiza tempo e aumenta a produtividade. Investir em melhorar suas habilidades de digitação é um investimento em seu futuro profissional.',
        instructions: 'Digite um texto mais longo e complexo.',
        difficulty: 5,
      },
    ],
  },
];
