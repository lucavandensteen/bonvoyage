# Bon Voyage — Site pour Luca, prof de français indépendant

Template one-page (HTML/CSS/JS pur, aucun build) pour **Luca**, prof de français indépendant,
donnant des cours **100 % en ligne** à des adultes anglophones expatriés en Belgique.
Le site est rédigé **en anglais** (la langue de la cible) avec du français distillé partout —
c'est voulu : le site lui-même donne un avant-goût de la méthode conversationnelle.

## Lancer en local

```bash
python3 -m http.server 4601 --directory .
# puis ouvrir http://localhost:4601
```

Ou simplement ouvrir `index.html` dans un navigateur (tout fonctionne en local, sans serveur).

## Sections incluses

| Section | Rôle |
|---|---|
| Hero + démo vocale | Accroche + transcription animée d'une conversation **parlée** (ondes sonores) |
| Le mot du jour | Micro-apprentissage ludique — expressions & jargon FR neutre (bouton "another one") |
| Vidéo | Emplacement pour la vidéo de présentation de Luca (90 s) |
| Why me | Les 6 plus-values du prof |
| You talk. I take the notes. | Plus-value unique : le PDF de notes envoyé après chaque cours |
| La méthode | Deux parcours : **Guided Path** (débutants) & **Organic Flow** (avancés), finissant par le PDF |
| What's your French level? | Quiz de niveau — pré-remplit automatiquement le niveau dans le formulaire de contact |
| Lessons & pricing | 3 formules (100 % en ligne) + mention entreprises |
| Reviews | Témoignages d'expats |
| Book your free 15-min call | Emplacement Calendly + formulaire de contact |
| FAQ | 6 questions types (accordéon) |

## À personnaliser (checklist)

1. **Nom & identité** — marque **"Bon Voyage"** (le logo est dans le dossier). Le prof s'appelle **Luca**.
2. **Vidéo** — remplacer le bloc `#videoPlaceholder` par un embed YouTube/Vimeo
   (l'exemple exact est en commentaire HTML juste au-dessus du bloc).
3. **Calendrier** — remplacer `.book-calendar` par le widget Calendly / Cal.com
   (créer un événement de **15 min** ; instructions en commentaire HTML dans la section `#book`).
4. **Formulaire** — le formulaire est une démo front-end. Pour le rendre fonctionnel :
   - [Formspree](https://formspree.io) : `<form action="https://formspree.io/f/VOTRE_ID" method="POST">`
   - ou Netlify Forms si hébergé sur Netlify (`data-netlify="true"`)
   - le point d'accroche est marqué `TODO` dans `js/main.js`.
5. **Tarifs** — ajuster les prix placeholder dans la section `#lessons`.
6. **Contact** — email, WhatsApp, réseaux et n° d'entreprise dans le footer.
7. **Témoignages** — remplacer par de vrais avis (avec accord des élèves).
8. **Photos** — ajouter une vraie photo du prof (hero ou section About) pour humaniser.
9. **SEO** — ajuster `<title>` et `<meta name="description">`, ajouter Open Graph si besoin.

## Idées d'évolution

- Vraies pistes audio pour la prononciation du "mot du jour"
- Blog / ressources ("10 phrases pour survivre à la commune")
- Newsletter ("Le mot de la semaine" par email)
- Version FR/NL du site pour le référencement local
- Google Analytics / Plausible + Google Business Profile pour le local SEO
