# NinjaScores prediction record / Bilan des pronostics NinjaScores

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25162755.svg)](https://doi.org/10.5281/zenodo.25162755)

**Every football and tennis prediction published by [NinjaScores](https://ninjascores.com), won or lost, one CSV file per month.**
Nothing is removed after the match. Anyone can download the files and recount the hit rate.

**Chaque pronostic foot et tennis publié par [NinjaScores](https://ninjascores.com), gagné ou perdu, un fichier CSV par mois.**
Rien n'est retiré après le match. Tout le monde peut télécharger les fichiers et recompter le taux de réussite.

<!-- STATS -->
### Football

| Month / Mois | Predictions / Pronostics | Won / Gagnés | Hit rate / Réussite | Avg odds / Cote moy. |
|---|---:|---:|---:|---:|
| [2026-10](foot/2026-10.csv) | 1108 | 798 | 72.0 % | 1.38 |
| [2026-11](foot/2026-11.csv) | 948 | 691 | 72.9 % | 1.33 |

### Tennis

_First full month to be published soon. / Premier mois complet bientôt publié._

_Last update / Dernière mise à jour : 2026-12-12_
<!-- /STATS -->

## How it works / Méthode

**Football** (since October 6, 2026)
- One prediction per match, computed from bookmaker odds and the recent form of both teams.
- The prediction is the last version shown before kick-off. After kick-off it is frozen.
- Settled on the 90-minute score (extra time and penalties do not count), like a bookmaker.
- Postponed or abandoned matches are void and are not in the files.

**Tennis** (since December 12, 2026)
- Up to two predictions per match (winner, first set, number of sets, games), computed from odds, head-to-head and the last 10 matches of both players.
- Settled on the set-by-set score. Retirements and walkovers are void and are not in the files.

**Football** (depuis le 6 octobre 2026) : un pronostic par match, calculé à partir des cotes et de la forme récente des deux équipes. C'est la dernière version affichée avant le coup d'envoi, figée ensuite. Réglé sur le score à 90 minutes (prolongation et tirs au but exclus). Matchs reportés ou arrêtés : annulés, absents des fichiers.

**Tennis** (depuis le 12 décembre 2026) : jusqu'à deux pronostics par match (vainqueur, 1er set, nombre de sets, jeux), calculés à partir des cotes, des confrontations directes et des 10 derniers matchs des deux joueurs. Réglés sur le score set par set. Abandons et forfaits : annulés, absents des fichiers.

## Columns / Colonnes

**`foot/*.csv`** (separator `;`, UTF-8): `date`, `coup_envoi_utc` (kick-off, UTC), `match`, `competition`, `pronostic` (prediction, in French), `cote` (odds), `note_sur_10` (confidence /10), `score_final` (90-min score), `resultat` (`gagne` = won, `perdu` = lost), `id_match_api_football` (fixture ID at API-Football).

**`tennis/*.csv`**: `date`, `debut_utc` (start, UTC), `match`, `tournoi`, `surface`, `pronostic`, `cote`, `frequence_pct` (how often it happened in the players' recent matches), `score_sets` (set-by-set score), `resultat`, `id_match_api_tennis`.

## Updates / Mises à jour

A finished month is added on the 2nd of the next month. The current month is live on the website:
- Football: [ninjascores.com/bilan-pronostics.csv](https://ninjascores.com/bilan-pronostics.csv) and [the record page](https://ninjascores.com/bilan-pronostics/)
- Tennis: [ninjascores.com/bilan-pronostics-tennis.csv](https://ninjascores.com/bilan-pronostics-tennis.csv)

Un mois terminé est ajouté le 2 du mois suivant. Le mois en cours est sur le site (liens ci-dessus).

## Disclaimer / Avertissement

Past results do not guarantee future results. Betting involves risk; 18+ only, play responsibly.
Les résultats passés ne garantissent pas les résultats futurs. Les paris comportent des risques ; réservé aux majeurs, jouez de façon responsable.

## License / Licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to reuse, including commercially, with credit to "NinjaScores (ninjascores.com)".
Réutilisation libre, y compris commerciale, en citant « NinjaScores (ninjascores.com) ».
