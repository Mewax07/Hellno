Voici la présentation de mon projet

# QObject

## Objectif

L'objectif de QObject est relativment simple transformer un fichier json, xml, yaml, toml ect... en un unfichi .qobj. C'est un nouveau format de fichier asser intrigant.

## Que fais QObject

Pour bien expliquer la chose je voudrais atteindre un système de superposition, en gros dans les json, xml, yaml, toml ect... il y a généralement des répétition avec des arrays mon objectif est de superposé chaque élément pour pouvoir optimiser la taille du fichier et aussi récupérer un élément le plus rapidement possible.

## Exemple

```json
[
    {
        "user1": {
            "email": "user1@exemple.com",
            "username": "user1"
        }
    },
    {
        "user2": {
            "email": "user2@exemple.com",
            "username": "user2"
        }
    },
    {
        "aurk": {
            "email": "aurk@exemple.com",
            "username": "aurk le best"
        }
    },
    {
        "zoulou_awkijd": {
            "email": "audi@gmail.com",
            "username": "Zoulou19_power"
        }
    }
]
```

ici on a 4 utilisateur dans l'array, l'objectif serais de superposé les users les uns sur les autres et d'avoir une sorte d'index pour lequel si on l'utilise comme moyen de soustraction ou autre on permetterai de récuperer le bonne utilisateur.

## Roadmap

Aide moi a coder ce système de superposition.
Pour cela propose moi les système et solutions et je vois le quel me semble juste.
