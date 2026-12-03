"use strict";

const { startOfMonth } = require('date-fns');
const { executeSelect } = require("../services/ExecuteQueryService");
const { limitCurrentYear, andCompany, getDateStart, getDateEnd } = require("./utils");
const { productCategoriesEnum, typeSearchEnum } = require('../utils/defaultValues');

const salesPeriodDashboard = async (date, isAdm, user, companyId, type = typeSearchEnum.MONTH) => {
    
    const [sales] = await salesDashboard(date, isAdm, user, companyId, type);
    const [visits] = await visitsPaidOut(date, isAdm, user, companyId, type);
    const [m2] = await productsM2(date, isAdm, user, companyId, type);
    const [satisfaction] = await salesSatisfaction(isAdm, user, companyId);
    const [applications] = await tanksApplied(date, isAdm, user, companyId, type);

    return { ...sales, ...m2, ...visits, ...satisfaction, ...applications };
}

const salesDashboard = async (date, isAdm, user, companyId, type = typeSearchEnum.MONTH) => {
    const start = getDateStart(date, type);
    const end = getDateEnd(date, type);

    const query = ` SELECT 
                        COUNT(s.id) count,                      
                        SUM(s.value) totalValueMonth, 
                        SUM(s.valueInput) totalValueInputMonth                     
                    FROM sales s                     
                    WHERE s.approved = true AND s.saleDate BETWEEN '${start}' AND '${end}' 
                    ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}`
    const result = await executeSelect(query);
    
    return result;
}

const salesDre = async (date, isAdm, user, companyId, approved = true) => {
    const dateString = startOfMonth(date).toISOString()

    const query = ` SELECT 	'FATURAMENTO_BRUTO' name, 
                            s.purpose description,
                            SUM(s.value) total, 
                            SUM(s.valueInput) totalCost, 
                            COUNT(s.id) count, 
                            MONTH(s.saleDate) month, YEAR(s.saleDate) year 
                    FROM sales s
                    WHERE s.approved = ${approved} AND YEAR(s.saleDate) = YEAR('${dateString}') ${limitCurrentYear(date, 's.saleDate')}
                    ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}
                    GROUP BY MONTH (s.saleDate), YEAR(s.saleDate), s.purpose
                    ORDER BY YEAR(s.saleDate) DESC, MONTH (s.saleDate) DESC`

    const result = await executeSelect(query);
    return result
}

const m2Dre = async (date, isAdm, user, companyId) => {
    const dateString = startOfMonth(date).toISOString()
    const query = ` SELECT 	'M2' name, 
                            SUM(sp.amount) total, 
                            COUNT(s.id) count, 
                            SUM(s.valuePerMeter) valuePerMeter,
                            MONTH(s.saleDate) month, YEAR(s.saleDate) year
                    FROM saleProducts sp 
                    INNER JOIN sales s ON s.id = sp.saleId 
                    INNER JOIN products p ON p.id = sp.productId 
                    INNER JOIN companies c ON c.id = s.companyId 
                    WHERE s.approved = true AND 
                        YEAR(s.saleDate) = YEAR('${dateString}') AND 
                        p.categoryId = ${productCategoriesEnum.SERVICO_M2} ${limitCurrentYear(date, 's.saleDate')}
                    ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}
                    GROUP BY MONTH (s.saleDate), YEAR(s.saleDate)
                    ORDER BY YEAR(s.saleDate) DESC, MONTH (s.saleDate) DESC`

    const result = await executeSelect(query);
    return result
}

const productsM2 = async (date, isAdm, user, companyId, type) => {
    const start = getDateStart(date, type);
    const end = getDateEnd(date, type);

    const query = ` SELECT SUM(sp.amount) m2 
                    FROM saleProducts sp 
                    INNER JOIN sales s ON s.id = sp.saleId 
                    INNER JOIN products p ON p.id = sp.productId 
                    INNER JOIN companies c ON c.id = s.companyId 
                    WHERE s.approved = true AND 
                          s.saleDate BETWEEN '${start}' AND '${end}' AND 
                          p.categoryId = ${productCategoriesEnum.SERVICO_M2} ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}`

    const result = await executeSelect(query);
    return result
}

const visitsPaidOut = async (date, isAdm, user, companyId, type) => {
    const start = getDateStart(date, type);
    const end = getDateEnd(date, type);

    const query = ` SELECT COUNT(s.id) countVisis, SUM(s.value) totalValueVisitsMonth FROM visits s 
                    WHERE s.paidOut = true AND 
                          s.paymentDate BETWEEN '${start}' AND '${end}' 
                    ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}`

    const result = await executeSelect(query);
    return result
}

const visitsPaidOutDre = async (date, isAdm, user, companyId) => {
    const dateString = startOfMonth(date).toISOString()
    const query = ` SELECT 'FATURAMENTO_BRUTO' name, 
                            SUM(v.value) total, 
                            SUM(v.km) km, 
                            COUNT(v.id) count, 
                            MONTH(v.paymentDate) month, YEAR(v.paymentDate) year FROM visits v
                    WHERE v.paidOut = true AND YEAR(v.paymentDate) = YEAR('${dateString}') ${limitCurrentYear(date, 'v.paymentDate')}
                    ${isAdm ? andCompany('v', companyId) : andCompany('v', user.companyId)}
                    GROUP BY MONTH (v.paymentDate), YEAR(v.paymentDate)
                    ORDER BY YEAR(v.paymentDate) DESC, MONTH (v.paymentDate) DESC`

    const result = await executeSelect(query);
    return result
}

const salesSatisfaction = async (isAdm, user, companyId) => {
    const query = ` SELECT SUM(s.satisfaction) satisfactionValue, COUNT(s.id) satisfactionCount
                    FROM sales s WHERE s.satisfactionSurveyDate IS NOT NULL
                    ${isAdm ? andCompany('s', companyId) : andCompany('s', user.companyId)}`

    const result = await executeSelect(query);
    return result
}

const applicationDre = async (date, isAdm, user, companyId) => {
    const dateString = startOfMonth(date).toISOString()
    const query = ` SELECT 	'TANQUES' name, 
                            SUM(a.amount) total, 
                            MONTH(a.date) month, YEAR(a.date) year 
                    FROM applications a 
                    WHERE YEAR(a.date) = YEAR('${dateString}')  ${limitCurrentYear(date, 'a.date')}
                    ${isAdm ? andCompany('a', companyId) : andCompany('a', user.companyId)}
                    GROUP BY MONTH (a.date), YEAR(a.date)
                    ORDER BY YEAR(a.date) DESC, MONTH (a.date) DESC`

    const result = await executeSelect(query);
    return result
}

const tanksApplied = async (date, isAdm, user, companyId, type) => {
    const start = getDateStart(date, type);
    const end = getDateEnd(date, type);

    const query = ` SELECT 	SUM(a.amount) tanksApplied                           
                    FROM applications a 
                    WHERE a.date BETWEEN '${start}' AND '${end}' 
                    ${isAdm ? andCompany('a', companyId) : andCompany('a', user.companyId)}`
    const result = await executeSelect(query);
    return result
}

module.exports = { salesPeriodDashboard, visitsPaidOutDre, salesDre, m2Dre, applicationDre }