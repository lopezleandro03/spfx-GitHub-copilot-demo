declare interface INxpDashboardWebPartStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  CompanyNameFieldLabel: string;
  ShowAnimationsFieldLabel: string;
  AppLocalEnvironmentSharePoint: string;
  AppLocalEnvironmentTeams: string;
  AppSharePointEnvironment: string;
  AppTeamsTabEnvironment: string;
}

declare module 'NxpDashboardWebPartStrings' {
  const strings: INxpDashboardWebPartStrings;
  export = strings;
}
