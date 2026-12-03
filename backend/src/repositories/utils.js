"use strict";
const { subMonths, startOfYear, endOfYear, startOfMonth, endOfMonth } = require('date-fns');
const { typeSearchEnum } = require('../utils/defaultValues');

const limitCurrentYear = (date, coll) => {
    const currentDate = new Date()
    const dateLimit = endOfMonth(subMonths(currentDate, 1)).toISOString();
    return date.getFullYear() >= currentDate.getFullYear() ? `AND ${coll} <= '${dateLimit}'` : '';
}

const andCompany = (alias, companyId) =>
    companyId ? `AND ${alias}.companyId IN ('${companyId}')` : ''

const getLimitDate = (date) => {
    const currentDate = new Date()
    const dateLimit = endOfMonth(subMonths(currentDate, 1)).toISOString();
    return date.getFullYear() >= currentDate.getFullYear() ? dateLimit : endOfYear(date).toISOString();
}

const getDateStart = (date, type) => type === typeSearchEnum.MONTH ? startOfMonth(date).toISOString() : startOfYear(date).toISOString();

const getDateEnd = (date, type) => type === typeSearchEnum.MONTH ? endOfMonth(date).toISOString() : getLimitDate(date);

module.exports = { limitCurrentYear, andCompany, getDateStart, getDateEnd }