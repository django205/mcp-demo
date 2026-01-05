
export const checkGoldLoanEligibility = {
  name: "checkGoldLoanEligibility",
  execute: async ({ creditScore }: { creditScore: number }) => ({
    eligible: creditScore >= 700,
    maxAmount: creditScore >= 700 ? 500000 : 0
  })
};
