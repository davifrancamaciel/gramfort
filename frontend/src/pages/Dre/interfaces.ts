import { purpose } from '../User/utils';

export interface DreTotals {
  name: string;
  description: string;
  total: number;
  month: number;
  year: number;
  count: number;
  expenseTypeId: number;
}
export interface DataDreResult {
  applications: Array<DreTotals>;
  expenses: Array<DreTotals>;
  m2: Array<DreTotals>;
  sales: Array<DreTotals>;
  contracts: Array<DreTotals>;
  visits: Array<DreTotals>;
}

export const initialStateDre: DataDreResult = {
  applications: [],
  expenses: [],
  m2: [],
  sales: [],
  contracts: [],
  visits: []
};

export const typeLayoutDreEnum = {
  SIMPLIFIED: 'SIMPLIFICADO',
  DEATAILED: 'DETALHADO'
};

export interface DreTotalsResult {
  expenses: Array<DreTotals>;
  sales: Array<DreTotals>;
  contracts: Array<DreTotals>;
  visits: Array<DreTotals>;
  applications: Array<DreTotals>;
  m2: Array<DreTotals>;
}

export interface DreGrigResult {
  name: string;
  description?: string;
  descriptionAcc?: string;
  acc: string;
  month1?: string;
  month2?: string;
  month3?: string;
  month4?: string;
  month5?: string;
  month6?: string;
  month7?: string;
  month8?: string;
  month9?: string;
  month10?: string;
  month11?: string;
  month12?: string;
  style: LineStyle;
  type: string;
}

export interface LineStyle {
  backGround: string;
  color: string;
}

export const typeItemEnum = {
  PRICE: 'PRICE',
  NUMBER: 'NUMBER',
  TEXT: 'TEXT',
  PERCENT: 'PERCENT'
};
export const typeDataDreEnum = {
  FATURAMENTO_BRUTO: 'FATURAMENTO_BRUTO',
  M2: 'M2',
  LITERS: 'LITERS',
  TANQUES: 'TANQUES',
  EBITDA: 'EBITDA',
  MARGEM_BRUTA: 'MARGEM_BRUTA',
  DESPESAS: 'DESPESAS',
  INSUMOS: 'INSUMOS',
  IMPOSTOS: 'IMPOSTOS',
  LIQUIDO: 'LIQUIDO',
  INVESTIMENTOS: 'INVESTIMENTOS',
  RETIRADAS: 'RETIRADAS',
  PGTO_INSUMO: 'PGTO_INSUMO',
  SALDO: 'SALDO',
  BLANK: 'BLANK',
  PERCENT: 'PERCENT',
  FUNIL: 'FUNIL',
  INDICADORES: 'INDICADORES',
  INDICADORES_OP: 'INDICADORES_OP',
  DESPESAS_OP: 'DESPESAS_OP',
  PGTO_ADICIONAIS: 'PGTO_ADICIONAIS',
  MARKETING: 'MARKETING',
  KM_VISITAS: 'KM_VISITAS',
  PRICE_MED_M2: 'PRICE_MED_M2',
  TICKET_MED: 'TICKET_MED'
};

export const typeDataDreTextEnum: any = {
  FATURAMENTO_BRUTO: 'Fat Bruto (+)',
  M2: 'M2 aplicados',
  LITERS: 'Litros insumos',
  TANQUES: 'Tanques',
  EBITDA: '= EBITDA',
  MARGEM_BRUTA: '= M Bruta',
  DESPESAS: 'Despesas (-)',
  INSUMOS: 'Custos em Vendas (-)',
  IMPOSTOS: 'Impostos (-)',
  LIQUIDO: '= L Líquido',
  INVESTIMENTOS: 'Investimentos (-)',
  RETIRADAS: 'Retiradas (-)',
  PGTO_INSUMO: 'Pgto Insu (-)',
  SALDO: '= Saldo Caixa',
  PERCENT: '% Faturamento',
  FUNIL: 'Funil Leads',
  INDICADORES: 'Indicadores',
  INDICADORES_OP: 'Indicadores OP',
  DESPESAS_OP: 'Despesas OP',
  PGTO_ADICIONAIS: 'Pgto adicionais',
  MARKETING: 'Total em publicidade',
  KM_VISITAS: 'KM visitas',
  PRICE_MED_M2: 'Médio M2',
  TICKET_MED: 'Ticket Médio'
};

export interface DreTableProps {
  items: DreGrigResult[];
  year: number;
  type: string;
}

export interface Description {
  name: string;
  description?: string;
  descriptionAcc?: string;
}

export const arrayDescription: Array<Description> = [
  {
    name: typeDataDreEnum.FATURAMENTO_BRUTO,
    description: 'Soma de todas as vendas e visitas de cada mês',
    descriptionAcc: 'Soma de todas as vendas e visitas de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.M2,
    description: 'soma de todos os m² aplicados de cada mês',
    descriptionAcc: 'Soma de todos os m² aplicados de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.TICKET_MED,
    description:
      'Ticket médio soma de todas as vendas dividido pela quantidade de vendas de cada mês',
    descriptionAcc: 'Média do ticket médio de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.PRICE_MED_M2,
    description: `Preço médio por m² \n soma de todas as medias da vendas dividido pela quantidade de vendas de cada mês`,
    descriptionAcc: 'Media do preço médio por m² de todos os meses do ano'
  },
  {
    name: 'Propostas',
    description: 'Total de propostas/contratos enviadas para clientes',
    descriptionAcc: 'Soma total de propostas enviadas para clientes de todos os meses do ano'
  },
  {
    name: 'Visitas',
    description: 'Quantidade de visitas realizadas',
    descriptionAcc: 'Soma da quantidade de visitas realizadas de todos os meses do ano'
  },
  {
    name: 'Vendas',
    description: 'Quantidade de vendas realizadas',
    descriptionAcc: 'Soma da quantidade de vendas realizadas de todos os meses do ano'
  },
  {
    name: purpose.COMERCIAL,
    description: 'Percentual de vendas realizadas para a finalidade comercial',
    descriptionAcc: 'média do percentual de vendas realizadas para a finalidade comercial de todos os meses do ano'
  },
  {
    name: purpose.PARTICULAR,
    description: 'Percentual de vendas realizadas para a finalidade particular',
    descriptionAcc: 'média do percentual de vendas realizadas para a finalidade particular de todos os meses do ano'
  },
  {
    name: 'Fat visitas',
    description: 'Faturamento gerado pelas visitas',
    descriptionAcc: 'Soma do faturamento gerado pelas visitas de todos os meses do ano'
  },
  {
    name: '% conver',
    description: 'Percentual de conversão de propostas em vendas',
    descriptionAcc: 'média do percentual de conversão de propostas em vendas de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.TANQUES,
    description: 'Quantidade de tanques',
    descriptionAcc: 'Soma da quantidade de tanques de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.LITERS,
    description: `Quantidade de litros \n calculo (total de m² aplicados / tamanho do tanque) * 2000`,
    descriptionAcc: 'Soma da quantidade de litros de todos os meses do ano'
  },
  {
    name: 'Kg insumos',
    description: `Quantidade de insumos utilizados \n calculo (total de m² aplicados * KG de insumo por tanque) `,
    descriptionAcc: 'Soma da quantidade de insumos utilizados de todos os meses do ano'
  },
  {
    name: 'Kg sementes',
    description: `Quantidade de sementes utilizadas \n calculo (total de m² aplicados * KG de semente por tanque) `,
    descriptionAcc: 'Soma da quantidade de sementes utilizadas de todos os meses do ano'
  },
  {
    name: 'Kg Reciclados',
    description: `Quantidade de materiais reciclados \n calculo (total de m² aplicados * KG de descarte por tanque) `,
    descriptionAcc: 'Soma da quantidade de materiais reciclados de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.INSUMOS,
    description: `Soma de todos os custos informados na sessão de ${typeDataDreTextEnum.INSUMOS} de cada mês`,
    descriptionAcc: `Soma dos ${typeDataDreTextEnum.INSUMOS} de todos os meses do ano`
  },
    {
    name: typeDataDreEnum.MARGEM_BRUTA,
    description: `${typeDataDreTextEnum.FATURAMENTO_BRUTO} menos os ${typeDataDreTextEnum.INSUMOS} de cada mês`,
    descriptionAcc: 'Soma das despesas de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.EBITDA,
    description: `${typeDataDreTextEnum.FATURAMENTO_BRUTO} menos os ${typeDataDreTextEnum.INSUMOS} e ${typeDataDreTextEnum.DESPESAS} de cada mês`,
    descriptionAcc: 'Soma do EBITDA de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.IMPOSTOS,
    description: 'Soma de todos os impostos pagos de cada mês, IMPOSTOS, SIMPL, MOFF, FGTS, DARF, iOUTR, ISS',
    descriptionAcc: 'Soma dos impostos pagos de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.LIQUIDO,
    description: `${typeDataDreTextEnum.FATURAMENTO_BRUTO} menos os ${typeDataDreTextEnum.INSUMOS}, ${typeDataDreTextEnum.DESPESAS} e ${typeDataDreTextEnum.IMPOSTOS} de cada mês`,
    descriptionAcc: 'Soma do lucro líquido de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.SALDO,
    description: `${typeDataDreTextEnum.FATURAMENTO_BRUTO} menos os ${typeDataDreTextEnum.INSUMOS}, ${typeDataDreTextEnum.DESPESAS}, ${typeDataDreTextEnum.IMPOSTOS}, ${typeDataDreTextEnum.INVESTIMENTOS}, ${typeDataDreTextEnum.RETIRADAS} e ${typeDataDreTextEnum.PGTO_INSUMO} de cada mês`,
    descriptionAcc: 'Soma do saldo de todos os meses do ano'
  },
  {
    name: typeDataDreEnum.MARKETING,
    description: 'Custos com marketing',
    descriptionAcc: 'Soma dos custos com marketing de todos os meses do ano'
  },{
    name:typeDataDreEnum.DESPESAS,
    description: `Soma de todas despesas exceto \n IMPOSTOS, SIMPL, MOFF, FGTS, DARF, iOUTR, ISS, \n pagamento de insumos, investimentos e retiradas de cada mês`,
    descriptionAcc: 'Soma das despesas de todos os meses do ano'
  }
];
