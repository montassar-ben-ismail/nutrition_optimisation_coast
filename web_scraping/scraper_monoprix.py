"""
Scraper Monoprix — produits adaptés aux sportifs.

Génère :
    web_scraping/produits_monoprix.csv
"""

import argparse
import csv
import hashlib
import os
import re
import time
import unicodedata
import urllib.parse
import urllib.request
import urllib.robotparser
import urllib.error
from datetime import date
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup


DOSSIER = os.path.dirname(os.path.abspath(__file__))
BRUT = os.path.join(DOSSIER, "brut")
SORTIE = os.path.join(DOSSIER, "produits_monoprix.csv")

USER_AGENT = "Projet-academique-nutrition/1.0"
PAUSE_S = 2

PAGES_A_LIRE = [
    "https://courses.monoprix.tn/321-fruits",
    "https://courses.monoprix.tn/322-légumes",
    "https://courses.monoprix.tn/325-boucherie-volaille",
    "https://courses.monoprix.tn/326-pains-et-pâtisseries",
    "https://courses.monoprix.tn/327-poissonnerie",
    "https://courses.monoprix.tn/18-pâtes-farinesriz-et-légumes-secs",
    "https://courses.monoprix.tn/17-conserves-de-légumes-de-tomates-et-de-poissons",
    "https://courses.monoprix.tn/20-huiles-vinaigrescondiments-et-sauces",
    "https://courses.monoprix.tn/102-lait",
    "https://courses.monoprix.tn/103-oeufs",
    "https://courses.monoprix.tn/185-yaourts",
]

MOTS_EXCLUS = [
    "biscuit", "gateau", "gâteau", "gaufrette", "cracker",
    "chips", "pop corn", "pop-corn", "soda", "boisson gazeuse",
    "jus", "nectar", "sirop", "chocolat", "bonbon",
    "confiserie", "glace", "confiture", "caramel",
    "ketchup", "mayonnaise", "pizza", "burger", "nugget",
    "sandwich", "croquette",
]

ALIMENTS_AUTORISES = [
    "poulet", "dinde", "boeuf", "bœuf", "agneau", "lapin",
    "poisson", "thon", "sardine", "saumon", "merlu",
    "anchois", "maquereau", "moule", "crevette", "chevrettes",
    "oeuf", "œuf", "lait", "yaourt", "beurre",
    "lentille", "pois chiche", "haricot", "feve", "féve",
    "riz", "pâte", "pates", "couscous", "semoule", "farine",
    "avoine", "pain", "pomme de terre",
    "banane", "pomme", "orange", "kiwi", "datte",
    "carotte", "tomate", "courgette", "aubergine",
    "concombre", "salade", "épinard", "epinard",
    "brocoli", "chou", "poivron", "huile",
    "cacahuete", "cacahuète", "amande", "noix",
]


def nettoyer_texte(texte):
    texte = re.sub(r"\s+", " ", texte or "")
    return texte.strip(" \t\r\n-–|" )


def normaliser(texte):
    texte = str(texte).lower().replace("œ", "oe").replace("æ", "ae")
    texte = unicodedata.normalize("NFKD", texte)

    return "".join(
        caractere
        for caractere in texte
        if not unicodedata.combining(caractere)
    )


def produit_alimente(nom):
    nom_normalise = normaliser(nom)

    if any(normaliser(mot) in nom_normalise for mot in MOTS_EXCLUS):
        return False

    return any(
        normaliser(mot) in nom_normalise
        for mot in ALIMENTS_AUTORISES
    )


def encoder_url(url):
    morceau = urlsplit(url)

    chemin = urllib.parse.quote(
        morceau.path,
        safe="/%-",
    )

    requete = urllib.parse.quote(
        morceau.query,
        safe="=&",
    )

    return urllib.parse.urlunsplit((
        morceau.scheme,
        morceau.netloc,
        chemin,
        requete,
        morceau.fragment,
    ))


def lire_robot():
    robots_url = "https://courses.monoprix.tn/robots.txt"
    robot = urllib.robotparser.RobotFileParser()
    robot.set_url(robots_url)

    try:
        robot.read()
        print(f"robots.txt lu : {robots_url}")
    except Exception as erreur:
        print(f"robots.txt illisible : {erreur}")

    return robot


def telecharger(url, utiliser_cache=True):
    url = encoder_url(url)

    os.makedirs(BRUT, exist_ok=True)

    nom_cache = (
        hashlib.sha1(url.encode("utf-8")).hexdigest()
        + ".html"
    )
    chemin_cache = os.path.join(BRUT, nom_cache)

    if utiliser_cache and os.path.exists(chemin_cache):
        print(f"Cache utilisé : {chemin_cache}")
        with open(chemin_cache, "r", encoding="utf-8") as fichier:
            return fichier.read()

    requete = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html",
            "Accept-Language": "fr-FR,fr;q=0.9",
        },
    )

    print(f"Téléchargement : {url}")

    try:
        with urllib.request.urlopen(requete, timeout=30) as reponse:
            html = reponse.read().decode("utf-8", "replace")

    except urllib.error.HTTPError as erreur:
        raise RuntimeError(
            f"Erreur HTTP {erreur.code} pour {url}"
        )

    except urllib.error.URLError as erreur:
        raise RuntimeError(
            f"Connexion impossible : {erreur.reason}"
        )

    except TimeoutError:
        raise RuntimeError(
            f"Délai dépassé pour {url}"
        )

    with open(chemin_cache, "w", encoding="utf-8") as fichier:
        fichier.write(html)

    time.sleep(PAUSE_S)
    return html


def extraire_prix(texte):
    nombres = re.findall(
        r"\d+(?:[.,]\d{1,3})?",
        texte or "",
    )

    if not nombres:
        return ""

    return nombres[0].replace(",", ".")


def extraire_conditionnement(nom, texte_complet):
    texte = f"{nom} {texte_complet}"

    motifs = [
        r"\b\d+(?:[.,]\d+)?\s*(?:kg|g|gr|grammes?|ml|cl|l|litres?)\b",
        r"\b\d+\s*[x×]\s*\d+(?:[.,]\d+)?\s*(?:kg|g|gr|ml|cl|l)\b",
        r"\b\d+\s*(?:pièces?|pcs?|unités?|oeufs?)\b",
    ]

    for motif in motifs:
        correspondance = re.search(
            motif,
            texte,
            flags=re.IGNORECASE,
        )

        if correspondance:
            return nettoyer_texte(correspondance.group(0))

    return ""


def categorie_depuis_url(url):
    chemin = urlsplit(url).path.strip("/")
    partie = re.sub(r"^\d+-", "", chemin, count=1)
    partie = urllib.parse.unquote(partie)
    return partie.replace("-", " ").title()


def extraire_produits(html, categorie=""):
    soupe = BeautifulSoup(html, "html.parser")
    produits = []
    identifiants_vus = set()

    cartes = soupe.select(
        ".product-miniature.js-product-miniature"
    )

    for carte in cartes:
        lien = (
            carte.select_one(".h3.product-title a")
            or carte.select_one(".product-title a")
            or carte.select_one("[itemprop='name'] a")
        )

        if lien is None:
            continue

        nom = nettoyer_texte(
            lien.get_text(" ", strip=True)
        )
        href = lien.get("href", "")

        if not nom or not href:
            continue

        if not produit_alimente(nom):
            continue

        url_produit = encoder_url(
            urljoin(
                "https://courses.monoprix.tn/",
                href,
            )
        )
        identifiant = url_produit.rstrip("/")

        if identifiant in identifiants_vus:
            continue

        identifiants_vus.add(identifiant)

        prix_meta = carte.select_one(
            "[itemprop='offers'] meta[itemprop='price']"
        )

        prix = (
            prix_meta.get("content", "").strip()
            if prix_meta
            else ""
        )

        if not prix:
            zone_prix = carte.select_one("span.price")
            prix = extraire_prix(
                zone_prix.get_text(" ", strip=True)
                if zone_prix
                else ""
            )

        zone_contenance = carte.select_one(".div_contenance")

        conditionnement = (
            nettoyer_texte(
                zone_contenance.get_text(" ", strip=True)
            )
            if zone_contenance
            else ""
        )

        if not conditionnement:
            conditionnement = extraire_conditionnement(
                nom,
                carte.get_text(" ", strip=True),
            )

        produits.append({
            "nom": nom,
            "prix_tnd": prix.replace(",", "."),
            "conditionnement": conditionnement,
            "categorie": categorie,
        })

    return produits


def construire_url_page(url, numero):
    url = encoder_url(url)

    if numero == 1:
        return url

    separateur = "&" if "?" in url else "?"
    return f"{url}{separateur}page={numero}"


def lire_pages(url, max_pages=100, utiliser_cache=True):
    produits = []
    identifiants_vus = set()
    categorie = categorie_depuis_url(url)

    for numero in range(1, max_pages + 1):
        page_url = construire_url_page(url, numero)

        try:
            html = telecharger(
                page_url,
                utiliser_cache=utiliser_cache,
            )
        except RuntimeError as erreur:
            print(f"Erreur : {erreur}")
            break
        except PermissionError as erreur:
            print(f"Arrêt : {erreur}")
            break

        produits_page = extraire_produits(
            html,
            categorie,
        )
        nouveaux = 0

        for produit in produits_page:
            cle = (
                produit["nom"].lower(),
                produit["prix_tnd"],
                produit["conditionnement"].lower(),
            )

            if cle not in identifiants_vus:
                identifiants_vus.add(cle)
                produits.append(produit)
                nouveaux += 1

        print(
            f"{len(produits_page)} produits retenus, "
            f"{nouveaux} nouveaux"
        )

        if nouveaux == 0:
            break

    return produits


def main():
    analyseur = argparse.ArgumentParser(
        description="Scraper des aliments Monoprix adaptés aux sportifs"
    )

    analyseur.add_argument(
        "--max-pages",
        type=int,
        default=100,
    )
    analyseur.add_argument(
        "--sans-cache",
        action="store_true",
    )
    analyseur.add_argument(
        "--sortie",
        default=SORTIE,
    )

    arguments = analyseur.parse_args()

    lire_robot()

    aujourd_hui = date.today().isoformat()
    tous_les_produits = []

    for url in PAGES_A_LIRE:
        print(
            f"\nCatégorie : "
            f"{categorie_depuis_url(url)}"
        )

        produits = lire_pages(
            url,
            max_pages=arguments.max_pages,
            utiliser_cache=not arguments.sans_cache,
        )

        for produit in produits:
            produit["date_releve"] = aujourd_hui
            tous_les_produits.append(produit)

    uniques = {}

    for produit in tous_les_produits:
        cle = (
            produit["nom"].lower(),
            produit["prix_tnd"],
            produit["conditionnement"].lower(),
        )
        uniques.setdefault(cle, produit)

    colonnes = [
        "nom",
        "prix_tnd",
        "conditionnement",
        "categorie",
        "date_releve",
    ]

    os.makedirs(
        os.path.dirname(arguments.sortie),
        exist_ok=True,
    )

    with open(
        arguments.sortie,
        "w",
        newline="",
        encoding="utf-8",
    ) as fichier:
        ecrivain = csv.DictWriter(
            fichier,
            fieldnames=colonnes,
        )
        ecrivain.writeheader()
        ecrivain.writerows(uniques.values())

    print(
        f"\n{len(uniques)} produits enregistrés "
        f"dans {arguments.sortie}"
    )


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nCollecte interrompue.")
    except Exception as erreur:
        print(f"Erreur finale : {erreur}")