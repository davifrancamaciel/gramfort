import React, { useEffect, useState } from 'react';
import {
  WarningOutlined,
  CheckOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  DollarOutlined,
  MediumOutlined,
  LikeOutlined,
  RiseOutlined
} from '@ant-design/icons';

import {
  CardPropTypes,
  CardsResult,
  CardValues,
  initialStateCards
} from './Card/interfaces';
import {
  arrayExpensesTypesEnum,
  arrayReaplicacoes,
  roules,
  systemColors,
  typeSearchEnum
} from 'utils/defaultValues';
import { useAppContext } from 'hooks/contextLib';

import api from 'services/api-aws-amplify';
import {
  apiRoutes,
  appRoutes,
  arrayInput,
  arrayExpenses,
  arrayImpostos,
  arrayMarketing,
  arrayInvestment,
  arrayCashWithdrawal
} from 'utils/defaultValues';
import { formatPrice } from 'utils/formatPrice';
import { checkRouleProfileAccess } from 'utils/checkRouleProfileAccess';
import Card from './Card';
import { Header, Shortcut } from './styles';
import { formatDateEn } from 'utils/formatDate';
import { getValueExpensesByTypes } from 'pages/Expense/utils';
import { ExpenseResult } from 'pages/Expense/interfaces';
import FastFilter from 'components/FastFilter';
import { Filter, initialState } from './interfaces';
import { Divider } from 'antd';
import { LinkButton } from 'components/_inputs';
import { getPercent } from 'utils';

const arrayFilter = arrayExpensesTypesEnum.filter(
  (x: number) => !arrayExpenses.includes(x)
);

const getType = () => {
  if (window.location.pathname.includes(appRoutes.dashboardYear))
    return typeSearchEnum.YEAR;
  return typeSearchEnum.MONTH;
};

const Cards: React.FC = () => {
  const { userAuthenticated } = useAppContext();
  const [groups, setGroups] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState<CardsResult>(initialStateCards);
  const [cardsStatic, setCardsStatic] =
    useState<CardsResult>(initialStateCards);
  const [state, setState] = useState<Filter>(initialState);
  const [expensePaidOutYes, setExpensePaidOutYes] = useState<CardValues>(
    {} as CardValues
  );
  const [expensePaidOutNo, setExpensePaidOutNo] = useState<CardValues>(
    {} as CardValues
  );
  const [investment, setInvestiment] = useState<CardValues>({} as CardValues);
  const [input, setInput] = useState<CardValues>({} as CardValues);
  const [inputPayOut, setInputPayOut] = useState<CardValues>({} as CardValues);
  const [marketing, setMarketing] = useState<CardValues>({} as CardValues);
  const [marketingAcc, setMarketingAcc] = useState<CardValues>(
    {} as CardValues
  );
  const [impostos, setImpostos] = useState<CardValues>({} as CardValues);
  const [reaplicacoes, setReaplicacoes] = useState<CardValues>(
    {} as CardValues
  );
  const [cashWithdrawal, setCashWithdrawal] = useState<CardValues>(
    {} as CardValues
  );
  const [expenses, setExpenses] = useState<CardValues>({} as CardValues);
  const [faturamento, setFaturamento] = useState<number>(0);
  const [faturamentoAcc, setFaturamentoAcc] = useState<number>(0);
  const [liquido, setLiquido] = useState<number>(0);
  const [box, setBox] = useState<number>(0);
  const [bruto, setBruto] = useState<number>(0);
  const [currentYear, setCurrentYear] = useState<number>();

  const [dateEn, setDateEn] = useState('');

  useEffect(() => {
    const { signInUserSession } = userAuthenticated;
    setGroups(signInUserSession.accessToken.payload['cognito:groups']);
  }, []);

  useEffect(() => {
    const { date, companyId, _date } = state;
    actionStaticValues(date, companyId);
  }, [state.companyId, currentYear]);

  useEffect(() => {
    const { date, companyId, _date } = state;
    if (_date) {
      setCurrentYear(date.getFullYear());
      action(date, companyId);
    }
    setDateEn(formatDateEn(date.toISOString()));
  }, [state.companyId, state.date]);

  useEffect(() => {
    const _inputPayOut = getValueExpensesByTypes(
      cardsStatic?.expensesByType,
      arrayInput,
      true
    );
    setInputPayOut(_inputPayOut);
  }, [cardsStatic]);

  useEffect(() => {
    setExpensePaidOutYes(getValueExpenses(cards, 1));
    setExpensePaidOutNo(getValueExpenses(cards, 0));

    const _investment = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayInvestment,
      true
    );
    setInvestiment(_investment);

    const _input = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayInput,
      true
    );
    setInput(_input);

    const _marketing = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayMarketing,
      true
    );
    setMarketing(_marketing);

    const _impostos = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayImpostos,
      true
    );
    setImpostos(_impostos);

    const _reaplicacoes = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayReaplicacoes,
      true
    );
    setReaplicacoes(_reaplicacoes);

    const _marketingAcc = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayMarketing,
      true
    );
    setMarketingAcc(_marketingAcc);

    const _cashWithdrawal = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayCashWithdrawal,
      true
    );
    setCashWithdrawal(_cashWithdrawal);

    const _expenses = getValueExpensesByTypes(
      cards?.expensesByType,
      arrayExpenses,
      false
    );
    setExpenses(_expenses);
    const valueVisits = Number(cards?.sales.totalValueVisitsMonth!);

    const _faturamento = Number(cards?.sales.totalValueMonth!) + valueVisits;
    setFaturamento(_faturamento);

    const _faturamentoAcc =
      Number(cards?.salesAcc.totalValueMonth!) +
      Number(cards?.salesAcc.totalValueVisitsMonth!);
    setFaturamentoAcc(_faturamentoAcc);

    const _bruto = _faturamento - cards?.sales.totalValueInputMonth!;
    setBruto(_bruto);

    const _liquido = _bruto - _expenses.totalValueMonth;
    setLiquido(_liquido);

    setBox(
      _bruto -
        _expenses.totalValueMonth -
        _input.totalValueMonth -
        _investment.totalValueMonth
    );
  }, [cards]);

  const action = async (date: Date, companyId?: string) => {
    try {
      setLoading(true);

      const url = `${apiRoutes.dashboard}/cards?companyId=${
        companyId ? companyId : ''
      }`;
      const resp = await api.get(url, {
        dateReference: date.toISOString(),
        type: getType()
      });

      resp?.data && setCards(resp?.data);

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const actionStaticValues = async (date: Date, companyId?: string) => {
    const url = `${apiRoutes.dashboard}/cards-static?companyId=${
      companyId ? companyId : ''
    }${getParameter(arrayInput)}`;
    const resp = await api.get(url, {
      dateReference: date.toISOString(),
      paidOut: false
    });

    resp?.data && setCardsStatic(resp?.data);
  };

  const handleCardSaleMonth = (cards: CardsResult) => {
    return {
      loading,
      value: formatPrice(faturamento),
      color: systemColors.BLUE,
      text: `Faturamento (${cards?.sales.count!})`,
      subText: `Vendas e visitas`,
      icon: <ArrowDownOutlined />,
      url: `${appRoutes.sales}?_date=${dateEn}`,
      description: `Faturamento no período, considerando vendas e visitas. \n Valor total de vendas: ${formatPrice(cards?.sales.totalValueMonth!)} e valor total de visitas: ${formatPrice(
        cards?.sales.totalValueVisitsMonth!
      )}`
    } as CardPropTypes;
  };

  const handleCardSaleInputMonth = (cards: CardsResult) => {
    return {
      loading,
      value: formatPrice(cards?.sales.totalValueInputMonth!),
      color: systemColors.LIGHT_PINK,
      text: `Custos em vendas`,
      icon: <ArrowUpOutlined />,
      url: `${appRoutes.sales}?_date=${dateEn}`,
      subText: `(${getPercent(
        cards?.sales.totalValueInputMonth!,
        faturamento
      )}% da venda)`,
      description: `Custos em vendas no período, considerando apenas os items informados na sessão Relação de custos em vendas`
    } as CardPropTypes;
  };

  const handleCardFaturamentotMonth = (cards: CardsResult) => {
    return {
      loading,
      value: formatPrice(bruto),
      color: systemColors.BLUE,
      text: `Saldo bruto`,
      icon: <DollarOutlined />,
      url: `${appRoutes.sales}?_date=${dateEn}`,
      description: `Saldo bruto no período, considerando faturamento menos custos em vendas. \n Valor total de faturamento: ${formatPrice(faturamento)} e valor total de custos em vendas: ${formatPrice(
        cards?.sales.totalValueInputMonth!
      )}`
    } as CardPropTypes;
  };

  const getValueExpenses = (cards: CardsResult, filter: number) => {
    try {
      const { totalValueMonth, count } = cards?.expenses.find(
        (x: ExpenseResult) => Number(x.paidOut) === filter
      )!;
      return { totalValueMonth: Number(totalValueMonth), count };
    } catch (error) {
      return { totalValueMonth: 0, count: 0 };
    }
  };

  const getM2 = (m2: number) => {
    if (!m2) return 0;
    return parseFloat(m2.toString()).toFixed(0);
  };

  const getParameter = (array: Array<number>) =>
    array.map((x: number) => `&expenseTypeId=${x}`);

  return (
    <>
      <FastFilter state={state} setState={setState} type={getType()} />
      <Header>
        {Boolean(checkRouleProfileAccess(groups, roules.sales)) && (
          <>
            <Card {...handleCardSaleMonth(cards)} />
            <Card {...handleCardSaleInputMonth(cards)} />
            <Card {...handleCardFaturamentotMonth(cards)} />
          </>
        )}
        {Boolean(checkRouleProfileAccess(groups, roules.expenses)) && (
          <Card
            loading={loading}
            value={formatPrice(expenses.totalValueMonth)}
            color={systemColors.ORANGE}
            text={`DESPESAS (${expenses.count})`}
            icon={<ArrowUpOutlined />}
            url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
              arrayFilter
            )}`}
            description={`Total de despesas no período, considerando todos os tipos de despesas, \n exceto os tipos INSUMOS, INVESTIMENTOS e RETIRADAS. `}
          />
        )}
        {Boolean(checkRouleProfileAccess(groups, roules.sales)) && (
          <>
            <Card
              loading={loading}
              value={formatPrice(liquido)}
              color={systemColors.GREEN}
              text={`LUCRO LIQUIDO`}
              subText={`Lucratividade ${getPercent(liquido, faturamento)}%`}
              icon={<DollarOutlined />}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Lucro líquido no período, considerando faturamento menos custos em vendas e despesas. \n Valor total de faturamento: ${formatPrice(faturamento)}, valor total de custos em vendas: ${formatPrice(
                cards?.sales.totalValueInputMonth!
              )} e valor total de despesas: ${formatPrice(expenses.totalValueMonth)}`}
            />
            <Card
              loading={loading}
              value={`${formatPrice(liquido + impostos.totalValueMonth)}`}
              color={systemColors.YELLOW}
              text={`Ebitda (${getPercent(liquido + impostos.totalValueMonth, faturamento)}% FAT)`}
              icon={<RiseOutlined />}
              subText={`impostos (${formatPrice(impostos.totalValueMonth)})`}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Ebitda no período, considerando lucro líquido mais impostos. \n Valor total de lucro líquido: ${formatPrice(liquido)} e valor total de impostos: ${formatPrice(impostos.totalValueMonth)}`}
            />
          </>
        )}
      </Header>
      <Header>
        {Boolean(checkRouleProfileAccess(groups, roules.expenses)) && (
          <>
            <Card
              loading={loading}
              value={formatPrice(
                expensePaidOutYes.totalValueMonth +
                  expensePaidOutNo.totalValueMonth
              )}
              color={systemColors.BLUE}
              text={`TOTAL DE PGTOS (${
                expensePaidOutYes.count + expensePaidOutNo.count
              })`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}`}
              description="Total de todas a despesas pagas e não pagas"
            />
            <Card
              loading={loading}
              value={formatPrice(expensePaidOutYes.totalValueMonth)}
              color={systemColors.GREEN}
              text={`PAGO (${expensePaidOutYes.count})`}
              icon={<CheckOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}&paidOut=true`}
              description="Total de despessas pagas"
            />
            <Card
              loading={loading}
              value={formatPrice(expensePaidOutNo.totalValueMonth)}
              color={systemColors.RED}
              text={`A PAGAR (${expensePaidOutNo.count})`}
              icon={<WarningOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}&paidOut=false`}
              description="Total de despesas não pagas"
            />

            <Card
              loading={loading}
              value={formatPrice(marketing.totalValueMonth)}
              color={systemColors.LIGHT_GREY}
              text={`MARKETING (${marketing.count})`}
              subText={`${getPercent(
                marketing.totalValueMonth,
                faturamento
              )}% Mês / ${getPercent(
                marketingAcc.totalValueMonth,
                faturamentoAcc
              )}% Ano`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
                arrayMarketing
              )}`}
              description={`Total de despesas de marketing no período, considerando todos os tipos de despesas de marketing. \n MKT, TPAGO, MOFF, EVENT e MPUB \n Valor total de despesas de marketing: ${formatPrice(marketing.totalValueMonth)} \n Percentual do faturamento no período: ${getPercent(marketing.totalValueMonth, faturamento)}% \n Percentual do faturamento no ano: ${getPercent(marketingAcc.totalValueMonth, faturamentoAcc)}% `}
            />
            <Card
              loading={loading}
              value={formatPrice(impostos.totalValueMonth)}
              color={systemColors.LIGHT_GREY}
              text={`IMPOSTOS (${impostos.count})`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
                arrayImpostos
              )}`}
              description={`Total de impostos no período, considerando todos os tipos de impostos. \n IMPOSTOS, SIMPL, MOFF, FGTS, DARF, iOUTR e ISS \n Valor total de impostos: ${formatPrice(impostos.totalValueMonth)}`}
            />
            <Card
              loading={loading}
              value={formatPrice(investment.totalValueMonth)}
              color={systemColors.LIGHT_GREY}
              text={`INVESTIMENTOS (${investment.count})`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
                arrayInvestment
              )}`}
              description={`Total de investimentos no período, considerando todos os tipos de investimentos. \n Valor total de investimentos: ${formatPrice(investment.totalValueMonth)}`}
            />
            <Card
              loading={loading}
              value={formatPrice(input.totalValueMonth)}
              color={systemColors.LIGHT_GREY}
              text={`INSUMOS (${input.count})`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
                arrayInput
              )}`}
              description={`Total de despesas/pagamentos de insumos no período. \n Valor total de insumos: ${formatPrice(input.totalValueMonth)}`}
            />

            <Card
              loading={loading}
              value={formatPrice(cashWithdrawal.totalValueMonth)}
              color={systemColors.LIGHT_GREY}
              text={`RETIRADAS (${cashWithdrawal.count})`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
                arrayCashWithdrawal
              )}`}
              description={`Total de retiradas no período, considerando todos os tipos de retiradas. \n Valor total de retiradas: ${formatPrice(cashWithdrawal.totalValueMonth)}`}
            />
            <Card
              loading={loading}
              value={formatPrice(
                faturamento / cards?.sales.totalValueInputMonth!
              )}
              color={systemColors.LIGHT_GREY}
              text={`MARKUP`}
              subText={`CUSTO VENDA`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Markup no período, considerando faturamento dividido pelos custos em vendas. \n Valor total de faturamento: ${formatPrice(faturamento)} e valor total de custos em vendas: ${formatPrice(
                cards?.sales.totalValueInputMonth!
              )}`}
            />
            <Card
              loading={loading}
              value={`${getPercent(reaplicacoes.totalValueMonth!, faturamento)}%`}
              color={systemColors.LIGHT_GREY}
              text={`TAXA DE REAPLICAÇÃO`}
              icon={<ArrowUpOutlined />}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Taxa de reaplicação no período, considerando a soma das despesas de reaplicação dividido pelo faturamento. \n Valor total de reaplicação: ${formatPrice(reaplicacoes.totalValueMonth!)} e valor total de faturamento: ${formatPrice(
                faturamento
              )}\n Formula: (${formatPrice(reaplicacoes.totalValueMonth!)} / ${formatPrice(faturamento)}) * 100`}
            />
          </>
        )}

        {Boolean(checkRouleProfileAccess(groups, roules.saleUserIdChange)) && (
          <Card
            loading={loading}
            value={formatPrice(box)}
            color={systemColors.BLUE}
            text={`SALDO CAIXA`}
            icon={<DollarOutlined />}
            url={`${appRoutes.sales}?_date=${dateEn}`}
            description={`Saldo de caixa no período, considerando faturamento menos custos em vendas, despesas, insumos e investimentos. \n Valor total de faturamento: ${formatPrice(faturamento)}, \n Valor total de custos em vendas: ${formatPrice(
              cards?.sales.totalValueInputMonth!
            )}, \n Valor total de despesas: ${formatPrice(expenses.totalValueMonth)}, \n Valor total de insumos: ${formatPrice(input.totalValueMonth)}, \n Valor total de investimentos: ${formatPrice(
              investment.totalValueMonth
            )}`}
          />
        )}
        {Boolean(checkRouleProfileAccess(groups, roules.expenses)) && (
          <Card
            loading={loading}
            value={formatPrice(inputPayOut.totalValueMonth)}
            color={systemColors.RED}
            text={`INSUMOS a pagar (${inputPayOut.count})`}
            icon={<ArrowUpOutlined />}
            url={`${appRoutes.expenses}?_date=${dateEn}${getParameter(
              arrayInput
            )}&paidOut=false`}
            description={`Total de despesas/pagamentos de insumos a pagar no período e futuros`}
          />
        )}
      </Header>
      <Header>
        {Boolean(checkRouleProfileAccess(groups, roules.sales)) && (
          <>
            <Card
              loading={loading}
              value={`${getM2(cards?.sales.m2!)}`}
              color={systemColors.BLUE}
              text={`M2 APLICADO`}
              icon={<MediumOutlined />}
              subText={`(${cards?.sales.tanksApplied!} tanques)`}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Total de M2 em vendas no periodo \n quantidade total de tanques aplicados no periodo`}
            />
            <Card
              loading={loading}
              value={`${getPercent(
                cards.sales.satisfactionValue / 10,
                cards.sales.satisfactionCount
              )}%`}
              color={systemColors.BLUE}
              text={`ÍNDICE DE SATISFAÇÃO`}
              subText={`${cards.sales.satisfactionCount} avaliações`}
              icon={<LikeOutlined />}
              url={`${appRoutes.sales}?_date=${dateEn}`}
              description={`Índice de satisfação dos clientes em todas a vendas avaliadas`}
            />
          </>
        )}
      </Header>
      <div>
        <Divider>Atalhos</Divider>
        <Shortcut>
          {Boolean(checkRouleProfileAccess(groups, roules.expenses)) && (
            <LinkButton
              to={`${appRoutes.expenses}/create`}
              title="Criar nova despesa"
              text="Despesa"
            />
          )}
          {Boolean(checkRouleProfileAccess(groups, roules.clients)) && (
            <LinkButton
              to={`${appRoutes.clients}/create`}
              title="Criar novo cliente"
              text="Cliente"
            />
          )}
          {Boolean(checkRouleProfileAccess(groups, roules.visit)) && (
            <LinkButton
              to={`${appRoutes.visits}/create`}
              title="Criar nova visita"
              text="Visita"
            />
          )}
          {Boolean(checkRouleProfileAccess(groups, roules.sales)) && (
            <>
              <LinkButton
                to={`${appRoutes.contracts}/create`}
                title="Criar novo contrato"
                text="Contrato"
              />
              <LinkButton
                to={`${appRoutes.sales}/create`}
                title="Criar nova venda"
                text="Venda"
              />
            </>
          )}
        </Shortcut>
      </div>
    </>
  );
};

export default Cards;
