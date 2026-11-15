// Privacy Policy copy, structured as content blocks so LegalContent can
// render it (and so /terms can later reuse the same LegalPage template).

export const privacyPolicy = {
  title: "Privacy Policy",
  lastUpdated: "2024-06-23",
  blocks: [
    {
      type: "p",
      text: "This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.",
    },
    {
      // TODO: confirm copy — this sentence credits a policy generator and
      // will likely be removed in the client's final policy.
      type: "p",
      children: [
        {
          type: "text",
          text:
            "We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy. This Privacy Policy has been created with the help of the ",
        },
        {
          type: "link",
          text: "Privacy Policy Generator",
          href: "https://www.termsfeed.com/privacy-policy-generator/",
          external: true,
        },
        { type: "text", text: "." },
      ],
    },
    {
      type: "h2",
      id: "collecting-and-using-your-personal-data",
      text: "Collecting and Using Your Personal Data",
    },
    {
      type: "h3",
      id: "retention-of-your-personal-data",
      text: "Retention of Your Personal Data",
    },
    {
      type: "p",
      text: "The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations (for example, if we are required to retain your data to comply with applicable laws), resolve disputes, and enforce our legal agreements and policies.",
    },
    {
      type: "p",
      text: "The Company will also retain Usage Data for internal analysis purposes. Usage Data is generally retained for a shorter period of time, except when this data is used to strengthen the security or to improve the functionality of Our Service, or We are legally obligated to retain this data for longer time periods.",
    },
    {
      type: "h3",
      id: "transfer-of-your-personal-data",
      text: "Transfer of Your Personal Data",
    },
    {
      type: "p",
      text: "Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. It means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from Your jurisdiction.",
    },
    {
      type: "p",
      text: "Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.",
    },
    {
      type: "p",
      text: "The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of Your data and other personal information.",
    },
    {
      type: "h3",
      id: "delete-your-personal-data",
      text: "Delete Your Personal Data",
    },
    {
      type: "p",
      text: "You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.",
    },
    {
      type: "p",
      text: "Our Service may give You the ability to delete certain information about You from within the Service.",
    },
    {
      type: "p",
      text: "You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.",
    },
    {
      type: "p",
      text: "Please note, however, that We may need to retain certain information when we have a legal obligation or lawful basis to do so.",
    },
    {
      type: "h3",
      id: "disclosure-of-your-personal-data",
      text: "Disclosure of Your Personal Data",
    },
    {
      type: "h4",
      id: "business-transactions",
      text: "Business Transactions",
    },
    {
      type: "p",
      text: "If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.",
    },
    {
      type: "h4",
      id: "law-enforcement",
      text: "Law enforcement",
    },
    {
      type: "p",
      text: "Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).",
    },
  ],
};
