# Mobile UI Kit

Petite librairie HTML/CSS/JavaScript vanilla pour monter rapidement des interfaces web mobile-first.

Elle ne demande pas de build, pas de framework, et peut etre copiee telle quelle dans un projet.

## Fichiers

- `src/mobile-ui.css` : styles, tokens, composants et responsive.
- `src/mobile-ui.js` : interactions declaratives et API JS minimale.
- `index.html` : page de demo et catalogue de composants.
- `auth.html` : page d'authentification separee.
- `chat.html` : page de chat separee.
- `docs/AI_USAGE.md` : guide pratique pour generation d'interfaces par IA.

## Utilisation rapide

```html
<link rel="stylesheet" href="src/mobile-ui.css">
<script defer src="src/mobile-ui.js"></script>
```

Puis utilise les classes et attributs `data-ui-*` :

```html
<button class="ui-btn ui-btn-primary" data-ui-modal-open="demo-modal">
  Ouvrir
</button>

<div class="ui-modal" id="demo-modal" role="dialog" aria-modal="true">
  <div class="ui-modal-panel">
    <header class="ui-modal-head">
      <h2>Modal</h2>
      <button class="ui-icon-btn" data-ui-modal-close aria-label="Fermer">
        <span data-ui-icon="x"></span>
      </button>
    </header>
    <p>Contenu de la modal.</p>
  </div>
</div>
```

## Layout fixed

Header + barre de titre fixe :

```html
<header class="ui-header">...</header>

<div class="ui-titlebar ui-fixed-titlebar">
  <div>
    <h1>Titre</h1>
    <p class="ui-subtitle">Contexte</p>
  </div>
  <button class="ui-btn ui-btn-sm">Action</button>
</div>

<main class="ui-app ui-app-with-titlebar">
  ...
</main>
```

FAB a droite ou a gauche :

```html
<button class="ui-fab ui-fab-right"><span data-ui-icon="plus"></span></button>
<button class="ui-fab ui-fab-left"><span data-ui-icon="bell"></span></button>
```

La zone scrollable `ui-app` inclut un `padding-bottom` base sur `--ui-content-bottom-clearance` pour eviter que les FAB et le footer masquent le contenu.

## API JS

```js
MobileUI.toast("Message envoye", { type: "success" });
MobileUI.toast("Le contenu du message", { title: "Titre", type: "success" });
MobileUI.openModal("demo-modal");
MobileUI.closeModal("demo-modal");
MobileUI.setLoading(true);
MobileUI.setLoading(false);
```

## Composants inclus

- App shell mobile-first
- Header et footer fixes
- Side drawer
- Barre de titre fixe sous header
- Boutons, boutons icones et groupes d'actions
- Badges simples, soft, statut et dot
- Themes disponibles via `MobileUI.setTheme(...)`
- FAB gauche/droite avec ou sans pastille
- Notifications globales avec icone, titre, contenu et fermeture
- Modal et overlay
- Loaders
- Champs de formulaire normaux et compacts
- Labels avec icone, erreurs, placeholders et switchs
- Lignes de configuration `ui-setting-*` inspirees de Codex Mobile
- Listes deroulantes et menus contextuels custom
- Accordions, action lists, empty states, skeletons
- Bottom sheet, command palette, stepper, pagination
- Date picker simple, upload/dropzone, breadcrumbs, alert banner
- Boutons avec etat busy anime
- Page d'authentification separee
- Interface de chat separee avec composeur fixe
- Mini librairie d'icones SVG integree

## Variables de theme utiles

```css
:root {
  --ui-bg: #f7f8fb;
  --ui-surface: #ffffff;
  --ui-text: #151922;
  --ui-muted: #667085;
  --ui-line: #d8dee8;
  --ui-primary: #2563eb;
  --ui-radius: 8px;
  --ui-header-h: 56px;
  --ui-titlebar-h: 52px;
  --ui-footer-h: 58px;
  --ui-touch: 44px;
  --ui-fab-size: 56px;
  --ui-fab-offset-x: 16px;
  --ui-fab-offset-y: 16px;
}
```

Themes inclus : `default`, `ocean`, `forest`, `sunset`, `orchid`, `mono`, `mint`, `berry`.

Menus contextuels : utilise `ui-menu-down` ou `ui-menu-up` pour choisir le sens d'ouverture.

## Principes

- Mobile-first par defaut.
- Responsive au-dessus de `720px` et `1040px`.
- Classes prefixees `ui-` pour limiter les collisions.
- Design dense, sobre et reutilisable pour des outils web, dashboards, chats, formulaires et back-offices.
