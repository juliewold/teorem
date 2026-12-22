// The shared UI components (docs/standarder/design-tokens.md): what they render, and that they are the ones in use.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let server;
let ui;
before(async () => {
  server = await createServer({
    configFile: false, appType: "custom", logLevel: "error",
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  });
  const files = ["Button/Button.tsx", "Button/buttonClass.ts", "Alert/Alert.tsx", "Field/Field.tsx", "Choice/Choice.tsx"];
  ui = Object.assign({}, ...await Promise.all(files.map(file => server.ssrLoadModule(`/src/components/ui/${file}`))));
});
after(() => server.close());

const html = (component, props, ...children) => renderToStaticMarkup(createElement(component, props, ...children));

test("a button never submits a form unless it says so", () => {
  assert.equal(html(ui.Button, null, "Lagre"), '<button type="button" class="ui-button is-primary">Lagre</button>');
  assert.match(html(ui.Button, { type: "submit", variant: "danger" }, "Slett"), /type="submit" class="ui-button is-danger"/);
  assert.equal(ui.buttonClass("quiet", "small", "extra"), "ui-button is-quiet is-small extra");
});

test("an icon button has a name", () => {
  assert.match(html(ui.IconButton, { label: "Lukk" }), /aria-label="Lukk" title="Lukk"/);
});

test("errors are announced at once, other messages politely", () => {
  assert.match(html(ui.Alert, null, "Feil"), /role="alert"/);
  assert.match(html(ui.Alert, { tone: "success" }, "Lagret"), /class="ui-alert is-success" role="status"/);
});

test("a field's label belongs to its control", () => {
  assert.match(html(ui.Field, { label: "Navn", hint: "Valgfritt" }, createElement("input")),
    /^<label class="ui-field"><span class="ui-field-label">Navn<\/span><input\/><span class="ui-field-hint">Valgfritt<\/span><\/label>$/);
});

test("choices are radio buttons in a named group, otherwise checkboxes", () => {
  const choice = props => html(ui.Choice, { checked: false, onChange() {}, ...props }, "A");
  assert.match(choice({ name: "x" }), /type="radio" name="x"/);
  assert.match(choice({}), /type="checkbox"/);
  assert.match(html(ui.ChoiceGroup, { legend: "Tema" }), /^<fieldset class="ui-choice-group"><legend>Tema<\/legend>/);
});

test("dialogs use the shared Dialog", () => {
  // The two drawers slide in from the side. The TDT4160 reference card belongs to its lectures.
  const own = ["components/layout/Navbar/Navbar.tsx", "components/notes/NotesLayout/NotesLayout.tsx",
    "components/ui/Dialog/Dialog.tsx", "subjects/tdt4160/lectures/shared/referansekort.tsx"];
  const found = readdirSync("src", { recursive: true })
    .filter(name => name.endsWith(".tsx") && /<dialog\b|role="dialog"/.test(readFileSync(`src/${name}`, "utf8")));
  assert.deepEqual(found.sort(), own);
});
