"use strict";

const roules = {
    administrator: 'administrador',
    users: 'usuarios',
    products: 'produtos',
    sales: 'vendas',
    saleUserIdChange: 'vendedor_vendas',
    expenses: 'despesas',
    clients: 'clientes',
    supplier: 'fornecedores',
    visits: 'visitas',
    applications: 'aplicacoes',
    developers: 'desenvolvedores'
};
const pathRoutes = {
    sales: 'sales',
    contracts: 'contracts',
};

const cognito = {
    adminEnableUser: 'adminEnableUser',
    adminDisableUser: 'adminDisableUser',
    adminSetUserPassword: 'adminSetUserPassword',
    listUsers: 'listUsers',
    adminListGroupsForUser: 'adminListGroupsForUser',
    adminCreateUser: 'adminCreateUser',
    adminUpdateUserAttributes: 'adminUpdateUserAttributes',
    adminDeleteUser: 'adminDeleteUser',
    adminAddUserToGroup: 'adminAddUserToGroup',
    adminRemoveUserFromGroup: 'adminRemoveUserFromGroup',
    listUsersInGroup: 'listUsersInGroup'
}

const companyIdDefault = '723f5715-3d2e-4484-8eb1-d24927a78c55' // Ari delicatessen
const { STAGE } = process.env
const stageLink = STAGE === 'prd' ? 'prod' : STAGE;
const linkServices = `http://gramfort-${stageLink}.s3-website-us-east-1.amazonaws.com`;

const userType = {
    USER: 'USER',
    CLIENT: 'CLIENT',
    SUPPLIER: 'SUPPLIER'
}

const productCategoriesEnum = {
    SERVICO: 1,
    INSUMO: 2,
    CUSTO: 3,
    SERVICO_M2: 4
};

const typeSearchEnum = {
    MONTH: 'MONTH',
    YEAR: 'YEAR'
};

module.exports = { roules, cognito, companyIdDefault, userType, linkServices, pathRoutes, productCategoriesEnum, typeSearchEnum }