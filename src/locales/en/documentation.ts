export type DocBlock =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'dodont'; yes: string[]; no: string[] };
export interface DocPage { lead: string; sections: { title: string; blocks: DocBlock[] }[] }

export const p = (text: string): DocBlock => ({ kind: 'p', text });
export const ul = (...items: string[]): DocBlock => ({ kind: 'ul', items });
export const table = (head: string[], ...rows: string[][]): DocBlock => ({ kind: 'table', head, rows });
export const dodont = (yes: string[], no: string[]): DocBlock => ({ kind: 'dodont', yes, no });
export const s = (title: string, ...blocks: DocBlock[]) => ({ title, blocks });

export const labels = { do: 'Do', dont: 'Avoid' };

export const documentation = {
  introduction: { lead: 'FORMA is a design system and the tool that explains it. This page shows how the parts fit together.', sections: [
    s('What you will find', p('The system has six layers: foundations, tokens, components, patterns, templates and products. The explorer lets you enter at any of them and move up or down.'), ul('Foundations explain the decisions behind color, type, space and motion.', 'Components show real implementations, with variants, states and specifications.', 'Applications prove that the parts work together.')),
    s('How a component is built', p('Each component has a recipe: a file that maps visual slots, such as background or height, to tokens. The component reads the recipe to render and the Inspector reads the same recipe to document. There is no second version to keep in sync.'), table(['Layer', 'Example', 'Who changes it'], ['Primitive token', 'color.primary.600', 'Foundations team'], ['Semantic token', 'color.primary', 'Foundations team'], ['Recipe', 'button › primary › bg', 'Component owner'], ['Component', '<Button variant="primary">', 'Component owner'])),
    s('How to explore', ul('Use the Inspect tool and click any element on the canvas.', 'Use the Interact tool to operate a prototype as a user would.', 'Open the Inspector to see properties, tokens, specs, code and usage.', 'Press Ctrl or ⌘ + K to search everything.')),
  ] },
  principles: { lead: 'Five principles settle disagreements. When two solutions seem equally good, choose the one that follows more of them.', sections: [
    s('Clarity before style', p('People come to finish a task. Each element must make its purpose obvious, and decoration that competes with content is removed.')), s('Consistency with a reason', p('The same problem gets the same solution. A break in consistency is acceptable when the context is truly different, and the reason is written down.')),
    s('Hierarchy through contrast', p('Size, weight and space organize the page before color does. Color is kept for meaning: action, state and data.')), s('Accessible from the start', p('Contrast, keyboard and screen reader support are part of the definition of done, not a later review.')), s('Composable by default', p('Small parts with clear limits combine better than large parts with many options. If a component needs a tenth prop to fit a case, the case probably needs a new component.')),
  ] },
  naming: { lead: 'A good name lets someone find a thing without knowing it exists. Names describe purpose, not appearance.', sections: [
    s('Tokens', p('Token names go from general to specific, separated by dots.'), table(['Part', 'Question it answers', 'Example'], ['Category', 'What kind of value is it?', 'color'], ['Role', 'What is it for?', 'color.text'], ['Emphasis', 'How strong is it?', 'color.text.secondary'], ['State', 'When does it apply?', 'color.primary.hover']), dodont(['color.danger.text', 'spacing.16', 'radius.large'], ['red-dark', 'padding-card-new', 'rounded2'])),
    s('Components', ul('Use a singular noun in PascalCase: DatePicker, not DatePickers.', 'Name by function, not by place: Drawer, not RightPanel.', 'Use the same name in design, code and documentation.')), s('Props', ul('Use variant for style, size for scale and state for condition.', 'Booleans are adjectives: required, selectable, fullWidth.', 'Events start with on: onChange, onDismiss.')),
  ] },
  accessibility: { lead: 'The target is WCAG 2.2 level AA. Components cover the basics, and each product remains responsible for how they are combined.', sections: [
    s('What components guarantee', ul('Text and essential icons keep at least 4.5:1 contrast on system surfaces.', 'Every interactive element can be reached and used from the keyboard.', 'Focus is always visible, with a 2px ring.', 'Errors and status are written as text, never shown only as color.', 'Animation respects the reduced motion setting.')),
    s('What each product must check', table(['Topic', 'Check'], ['Structure', 'One main title per page and headings in order'], ['Names', 'Icon buttons with a label that describes the action'], ['Focus', 'After closing an overlay, focus returns to where it was'], ['Language', 'The page language is declared and changes with the interface'], ['Zoom', 'The page works at 200% without horizontal scrolling'])),
    s('How to test', ul('Complete the main task using only the keyboard.', 'Repeat it with a screen reader: NVDA on Windows or VoiceOver on macOS.', 'Turn on grayscale and confirm that states are still clear.')),
  ] },
  content: { lead: 'Words are part of the interface. Write the way you would explain it to a colleague: directly and without jargon.', sections: [
    s('Voice', ul('Address people as “you”.', 'Prefer short sentences and common words.', 'Use the present tense and the active voice.', 'Do not blame people when something fails.')), s('Buttons and links', dodont(['Save changes', 'Delete project', 'Read the release notes'], ['OK', 'Yes', 'Click here'])),
    s('Error messages', p('Say what happened and how to solve it. Leave out codes and apologies.'), dodont(['Enter a card number with 16 digits.', 'We could not load your invoices. Check your connection and try again.'], ['Invalid field.', 'Oops! Something went wrong.'])), s('Numbers and dates', ul('Use digits for quantities: “3 files”.', 'Format dates, numbers and currency for the reader’s region.', 'Align numbers to the end in tables.')),
  ] },
  responsive: { lead: 'A responsive layout reorganizes, it does not shrink. Each width deserves its own decision about what comes first.', sections: [
    s('Principles', ul('Start from the content and the most important task.', 'Let components respond to their container, not to the screen.', 'Keep touch targets at 44px or more on small screens.')), s('How components adapt', table(['Component', 'Wide', 'Narrow'], ['Sidebar Navigation', 'Icons and labels', 'Icons only, or Tab Bar'], ['Table', 'All columns', 'Scrolls inside its frame, or becomes a List'], ['Modal', 'Centered', 'Fills the available width'], ['Stepper', 'All labels', 'Only the current label'], ['Drawer', 'From the side', 'From the bottom'])),
    s('Review checklist', ul('Test at 390, 768, 1280 and 1440 pixels.', 'No page scrolls sideways.', 'The main action is reachable without searching for it.', 'Long text and large numbers do not break the layout.')),
  ] },
  governance: { lead: 'Governance keeps the system trustworthy. It defines who decides, how a component matures and how it leaves.', sections: [
    s('Component lifecycle', table(['Stage', 'Meaning', 'Can I use it?'], ['Beta', 'The API may change', 'In experiments'], ['New', 'Published in the current version', 'Yes'], ['Stable', 'Tested in at least two products', 'Yes'], ['Updated', 'Changed in the current version', 'Yes, after reading the changelog'], ['Deprecated', 'Has a replacement and an end date', 'Only in existing code'])),
    s('Roles', ul('Foundations team: owns tokens and approves breaking changes.', 'Component owner: answers for design, code and documentation of a component.', 'Contributors: anyone who proposes or improves something.')), s('Versioning', p('The system follows semantic versioning. A major version changes or removes an API. A minor version adds something compatible. A patch fixes a behavior. Deprecated items remain available for two minor versions.')),
  ] },
  contribution: { lead: 'The best components come from real needs in products. Here is how to propose one.', sections: [
    s('Before you start', ul('Search the library: there may be a component or a pattern for it.', 'Confirm that the need exists in at least two products.', 'Describe the problem before the solution.')), s('Process', table(['Step', 'Result', 'Who takes part'], ['1. Proposal', 'Problem, evidence and examples', 'Contributor'], ['2. Design', 'Variants, states and tokens', 'Contributor and owner'], ['3. Build', 'Recipe, component and preview', 'Contributor'], ['4. Review', 'Accessibility, API and content', 'Foundations team'], ['5. Release', 'Documentation and changelog', 'Owner'])),
    s('Definition of done', ul('Uses only semantic tokens.', 'Has every state: default, hover, focus, active, disabled and loading, when they apply.', 'Works from the keyboard and with a screen reader.', 'Was checked in both themes and on small screens.', 'Includes guidance on when to use and when to avoid.')),
  ] },
} satisfies Record<string, DocPage>;
