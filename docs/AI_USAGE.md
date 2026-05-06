# Mobile UI Kit - Guide IA

Ce guide sert a choisir rapidement les bons composants quand une IA genere une interface avec cette librairie.

## Regles generales

- Toujours mobile-first.
- Utiliser les classes `ui-*` existantes avant d'inventer un nouveau composant.
- Pour une page complete avec header fixe et titlebar, utiliser `ui-app ui-app-with-titlebar`.
- Pour une action importante, utiliser `ui-btn ui-btn-primary`.
- Pour une action en cours, ajouter `data-ui-busy-button` ou `aria-busy="true"`.
- Pour les icones, utiliser `data-ui-icon="nom"` au lieu de SVG inline.
- Pour les menus contextuels, choisir `ui-menu-down` ou `ui-menu-up`.

## Layout

Utiliser pour une page d'application mobile :

```html
<header class="ui-header">...</header>
<div class="ui-titlebar ui-fixed-titlebar">
  <span class="ui-titlebar-icon" data-ui-icon="home"></span>
  <h1>Titre</h1>
</div>
<main class="ui-app ui-app-with-titlebar">
  <div class="ui-main">...</div>
</main>
```

## Formulaires simples

Utiliser `ui-field` pour un champ classique.

```html
<div class="ui-field">
  <div class="ui-field-label">
    <label for="email">Email</label>
    <span data-ui-icon="mail"></span>
  </div>
  <input class="ui-input" id="email" placeholder="vous@example.com">
</div>
```

Erreur :

```html
<div class="ui-field is-error">
  <div class="ui-field-label">
    <label for="notes">Notes</label>
    <span data-ui-icon="alert"></span>
  </div>
  <textarea class="ui-textarea" id="notes"></textarea>
  <span class="ui-field-error">Message erreur.</span>
</div>
```

## Champs configuration

Utiliser `ui-setting-row` pour les ecrans de configuration.

Premiere ligne : icone + label + champ.
Deuxieme ligne : description pleine largeur.

```html
<label class="ui-setting-row">
  <span class="ui-setting-main">
    <span data-ui-icon="settings"></span>
    <strong class="ui-setting-label">Theme</strong>
  </span>
  <select class="ui-setting-input ui-setting-select">
    <option>Default</option>
  </select>
  <small class="ui-setting-desc">Description courte du reglage.</small>
</label>
```

Etat accent :

```html
<label class="ui-setting-row ui-setting-row-accent">...</label>
```

Etat erreur :

```html
<label class="ui-setting-row is-error">
  ...
  <span class="ui-setting-error">La valeur est invalide.</span>
</label>
```

## Feedback

Toast :

```html
<button data-ui-toast-title="Sauvegarde" data-ui-toast="Les donnees sont a jour." data-ui-toast-type="success">
  Toast
</button>
```

Alert banner :

```html
<div class="ui-alert-banner ui-alert-banner-warning">
  <span data-ui-icon="alert"></span>
  <div>
    <strong>Attention</strong>
    <p class="ui-subtitle">Message persistant.</p>
  </div>
</div>
```

## Navigation et overlays

Bottom sheet :

```html
<button data-ui-sheet-open="sheet-id">Ouvrir</button>
<div class="ui-bottom-sheet" id="sheet-id" aria-hidden="true">
  <div class="ui-sheet-panel">
    <span class="ui-sheet-handle"></span>
    <button data-ui-sheet-close>Fermer</button>
  </div>
</div>
```

Command palette :

```html
<button data-ui-command-open="command-id">Recherche rapide</button>
<div class="ui-command" id="command-id" aria-hidden="true">
  <div class="ui-command-panel">...</div>
</div>
```

## Patterns

- Accordion : afficher/masquer du contenu secondaire.
- Action list : ligne compacte avec actions rapides a droite.
- Empty state : etat vide centre avec icone.
- Skeleton : chargement temporaire.
- Stepper : processus en plusieurs etapes.
- Pagination : navigation paginee compacte.
- Date picker : `input type="date"` avec `ui-input`.
- Dropzone : ajout de fichier mobile.
- Breadcrumbs : chemin horizontal scrollable.

## Themes

Changer le theme :

```js
MobileUI.setTheme("forest");
```

Themes disponibles :

- `default`
- `ocean`
- `forest`
- `sunset`
- `orchid`
- `mono`
- `mint`
- `berry`
