// The defects in api-findings.md that the code tests prove.
// After logging a defect in Jira, put its key here, for example jira: 'SENT-12'.
// The key then shows in the HTML report and in the JUnit file that goes to Xray.
export const defects = {
  'D-01': { title: "A customer can read another customer's basket", jira: '' },
  'D-02': { title: "A customer can change another customer's basket", jira: '' },
  'D-03': { title: "A customer can place an order from another customer's basket", jira: '' },
  'D-04': { title: "The logout response exposes the customer's password hash", jira: '' },
  'D-05': { title: 'The login token contains the password hash', jira: '' },
  'D-06': { title: 'Checkout accepts an empty basket', jira: '' },
  'D-07': { title: 'The basket accepts a quantity of 0 or below', jira: '' },
  'D-08': { title: 'Registration does not enforce the password length', jira: '' },
  'D-09': { title: 'Registration accepts an invalid email address', jira: '' },
  'D-10': { title: 'An address is saved with required fields missing', jira: '' },
  'D-11': { title: 'Server errors (500) instead of clean refusals', jira: '' },
};

export type DefectId = keyof typeof defects;
