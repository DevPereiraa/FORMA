import { changelog } from './changelog';
import { components } from './components';
import { documentation, labels, type DocPage } from './documentation';
import { foundations } from './foundations';
import { nav } from './nav';
import { applicationDocs, patternDocs, templateDocs } from './patterns';
import { keyActions, props } from './reference';
import { ui } from './ui';

export const en = {
  ...ui, nav: nav, navUi: ui.nav, props, keyActions, components, foundations, patternDocs, templateDocs, applicationDocs, changelog, docLabels: labels,
  documentation: documentation as Record<keyof typeof documentation, DocPage>,
};
export type Dictionary = typeof en;
