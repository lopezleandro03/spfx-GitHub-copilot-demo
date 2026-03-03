import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import NxpDashboard from './components/NxpDashboard';
import { INxpDashboardProps } from './components/INxpDashboardProps';

export interface INxpDashboardWebPartProps {
  companyName: string;
  showAnimations: boolean;
}

export default class NxpDashboardWebPart extends BaseClientSideWebPart<INxpDashboardWebPartProps> {

  public render(): void {
    const element: React.ReactElement<INxpDashboardProps> = React.createElement(
      NxpDashboard,
      {
        companyName: this.properties.companyName,
        showAnimations: this.properties.showAnimations,
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName,
        environmentMessage: this._getEnvironmentMessage()
      }
    );

    ReactDom.render(element, this.domElement);
  }

  private _getEnvironmentMessage(): string {
    if (!!this.context.sdks.microsoftTeams) {
      return this.context.isServedFromLocalhost
        ? 'Running locally in Teams'
        : 'Running in Teams';
    }
    return this.context.isServedFromLocalhost
      ? 'Running locally in SharePoint'
      : 'Running in SharePoint';
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: 'NXP Dashboard Configuration'
          },
          groups: [
            {
              groupName: 'Settings',
              groupFields: [
                PropertyPaneTextField('companyName', {
                  label: 'Company Name'
                }),
                PropertyPaneToggle('showAnimations', {
                  label: 'Enable Animations',
                  checked: true
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
