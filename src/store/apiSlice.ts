import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api/v1',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as { auth: { token: string | null } }).auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const customBaseQuery = async (args: any, api: any, extraOptions: any) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.data) {
    const rawData = result.data as any;
    if (rawData && typeof rawData === 'object' && 'success' in rawData && 'data' in rawData) {
      return { ...result, data: rawData.data };
    }
  }
  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: customBaseQuery,
  tagTypes: [
    'Auth',
    'Staff',
    'Products',
    'Services',
    'Customers',
    'Suppliers',
    'Expenses',
    'MobileBanking',
    'CashBook',
    'SMS',
    'Dashboard',
    'Reports',
    'Sales'
  ],
  endpoints: (builder) => ({
    // Auth & Staff
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),
    registerShop: builder.mutation({
      query: (shopDetails) => ({
        url: '/auth/register',
        method: 'POST',
        body: shopDetails,
      }),
      invalidatesTags: ['Auth'],
    }),
    getStaff: builder.query<any[], void>({
      query: () => '/staff',
      providesTags: ['Staff'],
    }),
    createStaff: builder.mutation({
      query: (staffData) => ({
        url: '/staff',
        method: 'POST',
        body: staffData,
      }),
      invalidatesTags: ['Staff'],
    }),

    // POS & Checkout
    checkout: builder.mutation({
      query: (checkoutData) => ({
        url: '/sales/checkout',
        method: 'POST',
        body: checkoutData,
      }),
      invalidatesTags: ['Products', 'Customers', 'CashBook', 'Dashboard', 'Reports', 'Sales'],
    }),
    getInvoices: builder.query<any, { searchTerm?: string; page?: number; limit?: number; sort?: string } | void>({
      query: (params) => ({
        url: '/sales/invoices',
        params: params || {},
      }),
      providesTags: ['Sales'],
    }),
    getInvoiceDetails: builder.query<any, string>({
      query: (invoiceNo) => `/sales/invoices/${invoiceNo}`,
      providesTags: (result, error, arg) => [{ type: 'Sales', id: arg }],
    }),

    // Products
    getProducts: builder.query<any[], { searchTerm?: string; category?: string; lowStock?: string; page?: number; limit?: number } | void>({
      query: (params) => ({
        url: '/products',
        params: params || {},
      }),
      providesTags: ['Products'],
    }),
    createProduct: builder.mutation({
      query: (productData) => ({
        url: '/products',
        method: 'POST',
        body: productData,
      }),
      invalidatesTags: ['Products', 'Dashboard'],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...productData }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: productData,
      }),
      invalidatesTags: ['Products'],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products', 'Dashboard'],
    }),

    // Services
    getServices: builder.query<any[], { searchTerm?: string; page?: number; limit?: number } | void>({
      query: (params) => ({
        url: '/services',
        params: params || {},
      }),
      providesTags: ['Services'],
    }),
    createService: builder.mutation({
      query: (serviceData) => ({
        url: '/services',
        method: 'POST',
        body: serviceData,
      }),
      invalidatesTags: ['Services'],
    }),
    updateService: builder.mutation({
      query: ({ id, ...serviceData }) => ({
        url: `/services/${id}`,
        method: 'PATCH',
        body: serviceData,
      }),
      invalidatesTags: ['Services'],
    }),
    deleteService: builder.mutation({
      query: (id) => ({
        url: `/services/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Services'],
    }),

    // Customers & Dues
    getCustomers: builder.query<any[], { dueStatus?: string; searchTerm?: string; page?: number; limit?: number } | void>({
      query: (params) => ({
        url: '/customers',
        params: params || {},
      }),
      providesTags: ['Customers'],
    }),
    createCustomer: builder.mutation({
      query: (customerData) => ({
        url: '/customers/create-customer',
        method: 'POST',
        body: customerData,
      }),
      invalidatesTags: ['Customers'],
    }),
    updateCustomer: builder.mutation({
      query: ({ id, ...customerData }) => ({
        url: `/customers/${id}`,
        method: 'PATCH',
        body: customerData,
      }),
      invalidatesTags: ['Customers'],
    }),
    deleteCustomer: builder.mutation({
      query: (id) => ({
        url: `/customers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Customers'],
    }),
    payDue: builder.mutation({
      query: ({ id, amountPaid, paymentMethod }) => ({
        url: `/customers/${id}/pay-due`,
        method: 'POST',
        body: { amountPaid, paymentMethod },
      }),
      invalidatesTags: ['Customers', 'CashBook', 'Dashboard', 'Reports'],
    }),
    getOverdueCustomers: builder.query<any[], void>({
      query: () => '/dues/overdue',
      providesTags: ['Customers'],
    }),

    // Suppliers
    getSuppliers: builder.query<any[], void>({
      query: () => '/suppliers',
      providesTags: ['Suppliers'],
    }),
    createSupplier: builder.mutation({
      query: (supplierData) => ({
        url: '/suppliers',
        method: 'POST',
        body: supplierData,
      }),
      invalidatesTags: ['Suppliers'],
    }),

    // Expenses
    getExpenses: builder.query<any[], void>({
      query: () => '/expenses',
      providesTags: ['Expenses'],
    }),
    createExpense: builder.mutation({
      query: (expenseData) => ({
        url: '/expenses',
        method: 'POST',
        body: expenseData,
      }),
      invalidatesTags: ['Expenses', 'CashBook', 'Dashboard', 'Reports'],
    }),
    getBudgetStatus: builder.query<{ monthlyBudget: number; totalSpent: number; remainingBudget: number; usagePercentage: number }, void>({
      query: () => '/expenses/budget-status',
      providesTags: ['Expenses'],
    }),

    // Mobile Banking Wallet
    getMobileTransactions: builder.query<any[], void>({
      query: () => '/mobile-banking/transactions',
      providesTags: ['MobileBanking'],
    }),
    addMobileTransaction: builder.mutation({
      query: (transactionData) => ({
        url: '/mobile-banking/transactions',
        method: 'POST',
        body: transactionData,
      }),
      invalidatesTags: ['MobileBanking', 'CashBook', 'Dashboard', 'Reports'],
    }),

    // Cash Book
    getCashLedger: builder.query<any[], void>({
      query: () => '/cash/ledger',
      providesTags: ['CashBook'],
    }),
    getCashBalances: builder.query<{ cash: number; bKash: number; Nagad: number; Rocket: number; bank: number; totalBalance: number }, void>({
      query: () => '/cash/balances',
      providesTags: ['CashBook', 'MobileBanking'],
    }),
    submitDailyClosing: builder.mutation({
      query: (closingData) => ({
        url: '/cash/closing',
        method: 'POST',
        body: closingData,
      }),
      invalidatesTags: ['CashBook'],
    }),
    getClosingHistory: builder.query<any[], void>({
      query: () => '/cash/closings',
      providesTags: ['CashBook'],
    }),

    // SMS
    sendSMS: builder.mutation({
      query: (smsData) => ({
        url: '/sms/send',
        method: 'POST',
        body: smsData,
      }),
      invalidatesTags: ['SMS'],
    }),
    getSMSHistory: builder.query<any[], void>({
      query: () => '/sms/history',
      providesTags: ['SMS'],
    }),
    getSMSTemplates: builder.query<any[], void>({
      query: () => '/sms/templates',
      providesTags: ['SMS'],
    }),

    // Dashboard & Reports
    getDashboardStats: builder.query<{ todaySales: number; todayPurchases: number; todayExpenses: number; todayProfit: number; yesterdaySales: number; salesTrendPercentage: number; lowStockCount: number }, void>({
      query: () => '/dashboard/stats',
      providesTags: ['Dashboard'],
    }),
    getChartData: builder.query<any[], { groupBy: string }>({
      query: ({ groupBy }) => ({
        url: '/reports/sales-expense-chart',
        params: { groupBy },
      }),
      providesTags: ['Reports'],
    }),
    getPaymentMethodDistribution: builder.query<any[], void>({
      query: () => '/reports/payment-methods',
      providesTags: ['Reports'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterShopMutation,
  useGetStaffQuery,
  useCreateStaffMutation,
  useCheckoutMutation,
  useGetInvoicesQuery,
  useGetInvoiceDetailsQuery,
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useGetCustomersQuery,
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
  usePayDueMutation,
  useGetOverdueCustomersQuery,
  useGetSuppliersQuery,
  useCreateSupplierMutation,
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useGetBudgetStatusQuery,
  useGetMobileTransactionsQuery,
  useAddMobileTransactionMutation,
  useGetCashLedgerQuery,
  useGetCashBalancesQuery,
  useSubmitDailyClosingMutation,
  useGetClosingHistoryQuery,
  useSendSMSMutation,
  useGetSMSHistoryQuery,
  useGetSMSTemplatesQuery,
  useGetDashboardStatsQuery,
  useGetChartDataQuery,
  useGetPaymentMethodDistributionQuery,
} = apiSlice;
