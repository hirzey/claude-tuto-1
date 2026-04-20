# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Contexte

Mini-projet d'apprentissage Claude Code pour un SaaS solo en JavaScript. Pas de framework, pas de bundler — scripts Node.js purs exécutés directement.

## Commandes

```bash
node hello.js       # affiche un message de bienvenue
node contacts.js    # affiche la liste des contacts + teste validerEmail()
```

## Fichiers existants

| Fichier | Rôle |
|---|---|
| `hello.js` | Script de démonstration minimal |
| `contacts.js` | Tableau de contacts + fonctions de gestion |

## Structure de contacts.js

- **Données** : tableau `contacts` avec les champs `nom`, `email`, `telephone`, `entreprise`
- **Fonctions** :
  - `afficherContacts(contacts)` — affiche tous les contacts formatés dans la console
  - `rechercherParEmail(email)` — retourne l'objet contact correspondant ou `null`
  - `validerEmail(email)` — retourne `true`/`false` selon le format de l'email (regex)

## Conventions de code

- **Langue** : commentaires et noms de variables en français
- **Structure** : séparer les données et la logique avec `// === DONNÉES ===` et `// === LOGIQUE ===`
- **Affichage** : template literals avec étiquettes alignées pour un rendu lisible dans la console
- **Fonctions** : elles retournent des valeurs (pas d'effets de bord dans la logique) — l'affichage est séparé de la logique métier
- **Pas de dépendances** : aucun `npm init`, aucun `node_modules` — tout reste en vanilla JS
