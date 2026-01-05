
export const getCustomerProfile = {
  name: "getCustomerProfile",
  execute: async ({ customerId }: { customerId: string }) => ({
    customerId,
    segment: "GOLD",
    creditScore: 0
  })
};
