import type { Dictionary } from '../en';
import { changelog } from './changelog';
import { components } from './components';
import { documentation, labels } from './documentation';
import { foundations } from './foundations';
import { nav } from './nav';
import { applicationDocs, patternDocs, templateDocs } from './patterns';
import { keyActions, props } from './reference';
import { ui } from './ui';

export const pt: Dictionary = {
  ...ui, nav, navUi: ui.nav, props, keyActions, components, foundations, patternDocs, templateDocs, applicationDocs, changelog, docLabels: labels, documentation,
};
