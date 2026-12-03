"use strict";

const db = require('../../database');
const { Op } = require('sequelize');
const Expense = require('../../models/Expense')(db.sequelize, db.Sequelize);
const { handlerResponse, handlerErrResponse } = require("../../utils/handleResponse");
const { getUser, checkRouleProfileAccess } = require("../../services/UserService");
const { executeSelect, executeUpdate } = require("../../services/ExecuteQueryService");
const { roules, typeSearchEnum } = require("../../utils/defaultValues");
const salesRepository = require('../../repositories/salesRepository')
const expensesRepository = require('../../repositories/expensesRepository')
const { formatDate } = require("../../utils/formatDate");
const { getCompaniesIdsMap } = require("../../repositories/companiesRepository");

module.exports.cards = async (event, context) => {
    try {

        const user = await getUser(event)

        if (!user)
            return handlerResponse(400, {}, 'Usuário não encontrado')

        const defaultSales = {
            count: 0,
            totalValueMonth: 0,
            totalValueInputMonth: 0,
            m2: 0,
            totalValueVisitsMonth: 0,
            countVisis: 0
        }
        let data = {
            sales: defaultSales,
            salesAcc: defaultSales,
        }

        let isAdm = checkRouleProfileAccess(user.groups, roules.administrator);
        let date = new Date();
        const { queryStringParameters } = event
        if (queryStringParameters && queryStringParameters.dateReference)
            date = new Date(queryStringParameters.dateReference)
        let { companyId, type } = queryStringParameters;
        if (isAdm && !companyId)
            companyId = await getCompaniesIdsMap(user);

        if (checkRouleProfileAccess(user.groups, roules.sales)) {
            data.sales = await salesRepository.salesPeriodDashboard(date, isAdm, user, companyId, type);
            if (type === typeSearchEnum.MONTH)
                data.salesAcc = await salesRepository.salesPeriodDashboard(date, isAdm, user, companyId, typeSearchEnum.YEAR);
            if (type === typeSearchEnum.YEAR)
                data.salesAcc = data.sales;
        }

        if (checkRouleProfileAccess(user.groups, roules.expenses)) {
            data.expenses = await expensesRepository.expensesMonthDash(date, isAdm, user, companyId, type);
            data.expensesByType = await expensesRepository.expensesMonthByTypeDash(date, isAdm, user, companyId, type);
            if (type === typeSearchEnum.MONTH)
                data.expensesByTypeAcc = await expensesRepository.expensesMonthByTypeDash(date, isAdm, user, companyId, typeSearchEnum.YEAR);
            if (type === typeSearchEnum.YEAR)
                data.expensesByTypeAcc = data.expensesByType;
        }

        return handlerResponse(200, data)
    } catch (err) {
        return await handlerErrResponse(err)
    }
};

module.exports.cardsStatic = async (event, context) => {
    try {

        const user = await getUser(event)

        if (!user)
            return handlerResponse(400, {}, 'Usuário não encontrado')

        let data = {
            sales: { count: 0, totalValueCommissionMonth: 0, totalValueMonth: 0, users: 0 },
        }

        let isAdm = checkRouleProfileAccess(user.groups, roules.administrator);
        let date = new Date();
        const { queryStringParameters, multiValueQueryStringParameters } = event
        if (queryStringParameters && queryStringParameters.dateReference)
            date = new Date(queryStringParameters.dateReference)
        let { companyId, paidOut } = queryStringParameters;
        const { expenseTypeId } = multiValueQueryStringParameters;

        if (isAdm && !companyId)
            companyId = await getCompaniesIdsMap(user);

        if (checkRouleProfileAccess(user.groups, roules.expenses)) {
            data.expensesByType = await expensesRepository.getExpensesOpenPaymentByType(date, isAdm, user, companyId, expenseTypeId, paidOut);
        }

        return handlerResponse(200, data)
    } catch (err) {
        return await handlerErrResponse(err)
    }
};

module.exports.productGraphBar = async (event, context) => {
    try {
        const { pathParameters } = event
        const user = await getUser(event)

        if (!user)
            return handlerResponse(400, {}, 'Usuário não encontrado')

        let isAdm = checkRouleProfileAccess(user.groups, roules.administrator);
        let companyId = user.companyId
        if (isAdm)
            companyId = await getCompaniesIdsMap(user);

        let data = null;

        if (pathParameters.type === 'products')
            data = await productsSalesTotal(companyId);

        return handlerResponse(200, data)
    } catch (err) {
        return await handlerErrResponse(err)
    }
};

module.exports.expenses = async (event, context) => {
    try {
        const { queryStringParameters } = event
        const user = await getUser(event)

        if (!user)
            return handlerResponse(400, {}, 'Usuário não encontrado')

        const { paidOut, paymentDate } = queryStringParameters

        let isAdm = checkRouleProfileAccess(user.groups, roules.administrator);
        let companyId = user.companyId
        if (isAdm)
            companyId = await getCompaniesIdsMap(user);

        const query = ` SELECT DATE(e.paymentDate) paymentDate, COUNT(e.id) amount, SUM(e.value) value, paidOut, 
                               GROUP_CONCAT(id ORDER BY id ASC SEPARATOR ', ') AS ids
                        FROM expenses e
                        WHERE DATE(e.paymentDate) >= DATE('${paymentDate}') AND 
                              DATE(e.paymentDate) <= DATE(DATE_ADD(NOW(), INTERVAL 30 DAY)) AND 
                              e.paidOut = ${paidOut} 
                              AND e.companyId IN ('${companyId}')
                        GROUP BY DATE(e.paymentDate) 
                        ORDER BY DATE(e.paymentDate) ASC 
                        LIMIT 30;`
        let data = await executeSelect(query);
        const ids = data.map(x => x.ids).join(',')

        const expenses = await Expense.findAll({
            where: { id: { [Op.in]: ids.split(',') } }
        })

        const resp = data.map(x => ({
            ...x,
            expenses: getExpenses(expenses, x.ids)
        }))

        return handlerResponse(200, resp)
    } catch (err) {
        return await handlerErrResponse(err)
    }
};

const getExpenses = (expenses, ids) => {
    const searchIds = ids.split(',')
    return searchIds.map(id => expenses.find(e => e.id == id))
}

module.exports.expensesUpdate = async (event, context) => {
    try {
        const body = JSON.parse(event.body)
        const user = await getUser(event)

        if (!user)
            return handlerResponse(400, {}, 'Usuário não encontrado')
        if (!checkRouleProfileAccess(user.groups, roules.expenses))
            return handlerResponse(403, {}, 'Usuário não tem permissão acessar esta funcionalidade')
        const { paidOut, ids, paymentDate } = body

        let isAdm = checkRouleProfileAccess(user.groups, roules.expenses);

        const query = ` UPDATE expenses 
                            SET paidOut = ${paidOut}, updatedAt = NOW() 
                        WHERE id IN (${ids}) ${isAdm ? '' : `AND companyId = '${user.companyId}'`}`;
        const data = await executeUpdate(query);

        return handlerResponse(200, data, `Despesas ${ids} da data ${formatDate(paymentDate)} alteradas com sucesso`)
    } catch (err) {
        return await handlerErrResponse(err)
    }
};

const productsSalesTotal = async (companyId) => {
    const query = ` SELECT sp.productId id, p.name label, SUM(sp.amount) value
                    FROM saleProducts sp 
                    INNER JOIN products p ON p.id = sp.productId 
                    WHERE sp.companyId IN ('${companyId}')
                    GROUP BY sp.productId
                    ORDER BY SUM(sp.amount) DESC LIMIT 100`;
    return await executeSelect(query);
}

