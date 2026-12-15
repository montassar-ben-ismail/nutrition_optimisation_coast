"""Interface Tkinter : profil du sportif, choix des aliments, résultats de l'Algo Genetique"""

import tkinter as tk
from tkinter import ttk, messagebox

import matplotlib
matplotlib.use("TkAgg")
from matplotlib.figure import Figure
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg

from profil import (calculer_cible, FACTEURS_ACTIVITE,
                    AJUSTEMENT_OBJECTIF, PROTEINES_G_PAR_KG)
from aliments import charger_aliments
from ag import lancer_ag
from baseline import resoudre_simplexe


class Application(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Nutrition du sportif à coût minimal - Algorithme génétique")
        self.geometry("820x700")
        self.aliments = charger_aliments()
        self.cible = None

        self.onglets = ttk.Notebook(self)
        self.onglets.pack(fill="both", expand=True, padx=10, pady=(10, 0))
        self._onglet_profil()
        self._onglet_aliments()
        self._onglet_resultats()

        ttk.Button(self, text="Optimiser le menu (algorithme génétique)",
                   command=self.optimiser).pack(pady=10)

    # ------------------------------------------------------------------
    # Onglet 1 : profil + paramètres de l'AG
    # ------------------------------------------------------------------
    def _onglet_profil(self):
        page = ttk.Frame(self.onglets, padding=10)
        self.onglets.add(page, text="Profil")

        cadre = ttk.LabelFrame(page, text="Profil du sportif", padding=10)
        cadre.pack(fill="x")

        self.sexe = tk.StringVar(value="Homme")
        self.age = tk.StringVar(value="25")
        self.poids = tk.StringVar(value="75")
        self.taille = tk.StringVar(value="178")
        self.activite = tk.StringVar(value="Modéré")
        self.objectif = tk.StringVar(value="Maintien")
        self.sport = tk.StringVar(value="Mixte")

        champs = [
            ("Sexe", self.sexe, ["Homme", "Femme"]),
            ("Âge (ans)", self.age, None),
            ("Poids (kg)", self.poids, None),
            ("Taille (cm)", self.taille, None),
            ("Niveau d'activité", self.activite, list(FACTEURS_ACTIVITE)),
            ("Objectif", self.objectif, list(AJUSTEMENT_OBJECTIF)),
            ("Type de sport", self.sport, list(PROTEINES_G_PAR_KG)),
        ]
        for i, (libelle, variable, valeurs) in enumerate(champs):
            ttk.Label(cadre, text=libelle).grid(row=i, column=0, sticky="w", pady=3)
            if valeurs:
                w = ttk.Combobox(cadre, textvariable=variable, values=valeurs,
                                 state="readonly", width=18)
            else:
                w = ttk.Entry(cadre, textvariable=variable, width=20)
            w.grid(row=i, column=1, padx=10, pady=3)

        ttk.Button(cadre, text="Calculer la cible", command=self.calculer).grid(
            row=len(champs), column=0, columnspan=2, pady=(10, 0))

        cadre_cible = ttk.LabelFrame(page, text="Cible journalière", padding=10)
        cadre_cible.pack(fill="x", pady=10)
        self.lbl_cible = ttk.Label(cadre_cible, justify="left",
                                   text="Cliquez sur « Calculer la cible ».")
        self.lbl_cible.pack(anchor="w")

        cadre_ag = ttk.LabelFrame(page, text="Paramètres de l'algorithme génétique",
                                  padding=10)
        cadre_ag.pack(fill="x")
        self.taille_pop = tk.StringVar(value="100")
        self.generations = tk.StringVar(value="300")
        self.p_mutation = tk.StringVar(value="0.10")
        for i, (libelle, var) in enumerate([
                ("Taille de la population", self.taille_pop),
                ("Nombre de générations", self.generations),
                ("Taux de mutation (0 à 1)", self.p_mutation)]):
            ttk.Label(cadre_ag, text=libelle).grid(row=i, column=0, sticky="w", pady=3)
            ttk.Entry(cadre_ag, textvariable=var, width=10).grid(row=i, column=1,
                                                                 padx=10, pady=3)

    # ------------------------------------------------------------------
    # Onglet 2 : choix des aliments (cases à cocher, prix et max modifiables)
    # ------------------------------------------------------------------
    def _onglet_aliments(self):
        page = ttk.Frame(self.onglets, padding=10)
        self.onglets.add(page, text="Aliments")

        ttk.Label(page, text="Cochez les aliments autorisés. Les prix et les "
                             "quantités maximales sont modifiables.").grid(
            row=0, column=0, columnspan=9, sticky="w", pady=(0, 8))

        moitie = (len(self.aliments) + 1) // 2
        for bloc in range(2):
            decalage = bloc * 5
            for j, titre in enumerate(["Utiliser", "Aliment",
                                       "Prix (TND/kg)", "Max (g/jour)"]):
                ttk.Label(page, text=titre, font=("TkDefaultFont", 9, "bold")).grid(
                    row=1, column=decalage + j, padx=4, pady=(0, 4))

        self.lignes = []
        for i, a in enumerate(self.aliments):
            bloc, rang = divmod(i, moitie)
            c = bloc * 5
            actif = tk.BooleanVar(value=True)
            prix = tk.StringVar(value=f"{a['prix_kg']:g}")
            maxi = tk.StringVar(value=f"{a['max_g']:g}")
            ttk.Checkbutton(page, variable=actif).grid(row=rang + 2, column=c)
            ttk.Label(page, text=a["nom"]).grid(row=rang + 2, column=c + 1,
                                                sticky="w", padx=4)
            ttk.Entry(page, textvariable=prix, width=8).grid(row=rang + 2,
                                                             column=c + 2, padx=4, pady=2)
            ttk.Entry(page, textvariable=maxi, width=8).grid(row=rang + 2,
                                                             column=c + 3, padx=4, pady=2)
            self.lignes.append((actif, prix, maxi))
        page.columnconfigure(4, minsize=30)  # séparation entre les deux blocs

    # ------------------------------------------------------------------
    # Onglet 3 : résultats
    # ------------------------------------------------------------------
    def _onglet_resultats(self):
        page = ttk.Frame(self.onglets, padding=10)
        self.onglets.add(page, text="Résultats")

        self.table = ttk.Treeview(page, columns=("qte", "cout"), height=8)
        self.table.heading("#0", text="Aliment")
        self.table.heading("qte", text="Quantité (g)")
        self.table.heading("cout", text="Coût (TND)")
        self.table.column("#0", width=260)
        self.table.column("qte", width=120, anchor="e")
        self.table.column("cout", width=120, anchor="e")
        self.table.pack(fill="x")

        self.lbl_resume = ttk.Label(page, justify="left", font=("Courier", 10),
                                    text="Lancez l'optimisation pour voir le menu.")
        self.lbl_resume.pack(anchor="w", pady=8)

        self.figure = Figure(figsize=(6.5, 2.6), dpi=100)
        self.ax = self.figure.add_subplot(111)
        self.canvas = FigureCanvasTkAgg(self.figure, master=page)
        self.canvas.get_tk_widget().pack(fill="both", expand=True)

    # ------------------------------------------------------------------
    # Actions
    # ------------------------------------------------------------------
    def calculer(self):
        try:
            age = int(self.age.get())
            poids = float(self.poids.get().replace(",", "."))
            taille = float(self.taille.get().replace(",", "."))
            if not (10 <= age <= 100 and 30 <= poids <= 250 and 120 <= taille <= 230):
                raise ValueError
        except ValueError:
            messagebox.showerror("Erreur", "Vérifiez l'âge, le poids et la taille.")
            return None

        self.cible = calculer_cible(self.sexe.get(), age, poids, taille,
                                    self.activite.get(), self.objectif.get(),
                                    self.sport.get())
        c = self.cible
        self.lbl_cible.config(text=(f"Calories : {c['kcal']} kcal\n"
                                    f"Protéines : {c['proteines']} g\n"
                                    f"Glucides : {c['glucides']} g\n"
                                    f"Lipides : {c['lipides']} g"))
        return self.cible

    def optimiser(self):
        cible = self.calculer()
        if cible is None:
            self.onglets.select(0)
            return
        try:
            selection = []
            for a, (actif, prix, maxi) in zip(self.aliments, self.lignes):
                if actif.get():
                    selection.append({**a,
                                      "prix_kg": float(prix.get().replace(",", ".")),
                                      "max_g": float(maxi.get().replace(",", "."))})
            taille_pop = int(self.taille_pop.get())
            generations = int(self.generations.get())
            p_mut = float(self.p_mutation.get().replace(",", "."))
            if taille_pop < 10 or generations < 1 or not 0 < p_mut <= 1:
                raise ValueError
            if any(a["prix_kg"] < 0 or a["max_g"] < 10 for a in selection):
                raise ValueError
        except ValueError:
            messagebox.showerror("Erreur", "Vérifiez les prix, les quantités "
                                           "maximales et les paramètres de l'AG.")
            return
        if len(selection) < 3:
            messagebox.showwarning("Sélection trop courte",
                                   "Cochez au moins 3 aliments.")
            self.onglets.select(1)
            return

        resultat = lancer_ag(selection, cible, taille_pop=taille_pop,
                             generations=generations, p_mutation=p_mut)
        reference = resoudre_simplexe(selection, cible)
        self._afficher(selection, cible, resultat, reference)

    def _afficher(self, selection, cible, res, reference):
        for ligne in self.table.get_children():
            self.table.delete(ligne)
        lignes = [(a["nom"], g, g / 1000 * a["prix_kg"])
                  for a, g in zip(selection, res["grammes"]) if g > 0]
        lignes.sort(key=lambda l: -l[2])
        for nom, g, c in lignes:
            self.table.insert("", "end", text=nom, values=(f"{g:.0f}", f"{c:.2f}"))

        t = res["totaux"]
        texte = (f"Coût total (AG) : {res['cout']:.2f} TND/jour\n")
        if reference is not None:
            ecart = (res["cout"] - reference[0]) / reference[0] * 100
            texte += (f"Référence simplexe : {reference[0]:.2f} TND "
                      f"(écart de l'AG : {ecart:+.1f} %)\n")
        texte += (f"\n{'':<11}{'Obtenu':>8}{'Cible':>8}\n"
                  f"{'Calories':<11}{t['kcal']:>8.0f}{cible['kcal']:>8}\n"
                  f"{'Protéines':<11}{t['proteines']:>8.0f}{cible['proteines']:>8}\n"
                  f"{'Glucides':<11}{t['glucides']:>8.0f}{cible['glucides']:>8}\n"
                  f"{'Lipides':<11}{t['lipides']:>8.0f}{cible['lipides']:>8}")
        if res["penalite"] > 0:
            texte += ("\n\nAttention : la cible n'est pas atteinte avec cette "
                      "sélection.\nAutorisez plus d'aliments ou augmentez les "
                      "quantités maximales.")
        self.lbl_resume.config(text=texte)

        self.ax.clear()
        self.ax.plot(res["historique"])
        self.ax.set_xlabel("Génération")
        self.ax.set_ylabel("Fitness du meilleur menu")
        self.ax.set_title("Convergence de l'algorithme génétique")
        self.figure.tight_layout()
        self.canvas.draw()
        self.onglets.select(2)


if __name__ == "__main__":
    Application().mainloop()