import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Snackbar,
} from '@mui/material'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { calculerCible, getAliments, getOptions, optimiser } from './api.js'
import { appliquerSeo } from './seo.js'
import AppShell from './components/layout/AppShell.jsx'
import ProfilForm from './components/ProfilForm.jsx'
import ParametresAG from './components/ParametresAG.jsx'
import AlimentTable from './components/AlimentTable.jsx'
import Resultats from './components/Resultats.jsx'

const PROFIL_INITIAL = {
  sexe: '',
  age: '',
  poids: '',
  taille: '',
  activite: '',
  objectif: '',
  sport: '',
}

function profilComplet(source) {
  if (!source.sexe || !source.activite || !source.objectif || !source.sport) return false
  if (source.age === '' || source.poids === '' || source.taille === '') return false
  const age = Number(source.age)
  const poids = Number(source.poids)
  const taille = Number(source.taille)
  return (
    Number.isFinite(age) &&
    age >= 10 &&
    age <= 100 &&
    Number.isFinite(poids) &&
    poids >= 30 &&
    poids <= 250 &&
    Number.isFinite(taille) &&
    taille >= 120 &&
    taille <= 230
  )
}

const OPTIONS_INITIALES = {
  sexes: ['Homme', 'Femme'],
  activites: ['Sédentaire', 'Léger', 'Modéré', 'Intense', 'Très intense'],
  objectifs: ['Maintien', 'Prise de masse', 'Perte de poids'],
  sports: ['Endurance', 'Force', 'Mixte'],
}

const PARAMS_INITIAUX = {
  taille_pop: 100,
  generations: 300,
  p_mutation: 0.1,
  graine: '',
}

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const reduce = useReducedMotion()

  const [profil, setProfil] = useState(PROFIL_INITIAL)
  const [options, setOptions] = useState(OPTIONS_INITIALES)
  const [aliments, setAliments] = useState([])
  const [params, setParams] = useState(PARAMS_INITIAUX)
  const [cible, setCible] = useState(null)
  const [resultat, setResultat] = useState(null)
  const [chargement, setChargement] = useState(false)
  const [chargementAliments, setChargementAliments] = useState(true)
  const [erreurChargement, setErreurChargement] = useState('')
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' })

  const notifier = useCallback((message, severity = 'info') => {
    setToast({ open: true, message, severity })
  }, [])

  const fermerToast = (_event, reason) => {
    if (reason === 'clickaway') return
    setToast((t) => ({ ...t, open: false }))
  }

  const payloadProfil = useCallback(
    (source = profil) => ({
      ...source,
      age: Number(source.age),
      poids: Number(source.poids),
      taille: Number(source.taille),
    }),
    [profil],
  )

  const chargerDonnees = useCallback(async () => {
    setChargementAliments(true)
    setErreurChargement('')
    try {
      const [liste, opts] = await Promise.all([getAliments(), getOptions()])
      setAliments(liste.map((a) => ({ ...a, actif: false })))
      setOptions(opts)
    } catch (e) {
      setErreurChargement(e.message)
      notifier(`Impossible de charger les données : ${e.message}`, 'error')
    } finally {
      setChargementAliments(false)
    }
  }, [notifier])

  useEffect(() => {
    chargerDonnees()
  }, [chargerDonnees])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [location.pathname, reduce])

  useEffect(() => {
    appliquerSeo(location.pathname)
  }, [location.pathname])

  const calculer = async () => {
    if (!profilComplet(profil)) {
      notifier('Renseignez tous les champs du profil avec des valeurs valides.', 'error')
      return
    }
    try {
      const c = await calculerCible(payloadProfil())
      setCible(c)
      notifier('Cible nutritionnelle mise à jour.', 'success')
    } catch (e) {
      notifier(`Calcul impossible : ${e.message}`, 'error')
    }
  }

  const lancerOptimisation = async () => {
    if (!profilComplet(profil)) {
      notifier('Renseignez d’abord tous les champs de votre profil.', 'error')
      navigate('/profil')
      return
    }
    const actifs = aliments.filter((a) => a.actif)
    if (actifs.length < 3) {
      notifier('Cochez au moins 3 aliments pour lancer l’optimisation.', 'error')
      navigate('/aliments')
      return
    }

    const selection = actifs.map((a) => ({
      nom: a.nom,
      prix_kg: Number(a.prix_kg),
      kcal: Number(a.kcal),
      proteines: Number(a.proteines),
      glucides: Number(a.glucides),
      lipides: Number(a.lipides),
      max_g: Number(a.max_g),
      categorie: a.categorie ?? null,
    }))

    if (
      selection.some(
        (a) =>
          !Number.isFinite(a.prix_kg) ||
          a.prix_kg < 0 ||
          !Number.isFinite(a.max_g) ||
          a.max_g < 10,
      )
    ) {
      notifier('Vérifiez les prix et les quantités maximales des aliments sélectionnés.', 'error')
      navigate('/aliments')
      return
    }

    const payload = {
      profil: payloadProfil(),
      aliments: selection,
      taille_pop: Number(params.taille_pop),
      generations: Number(params.generations),
      p_mutation: Number(String(params.p_mutation).replace(',', '.')),
      graine:
        params.graine === '' || params.graine === null || params.graine === undefined
          ? null
          : Number(params.graine),
    }

    if (
      !Number.isInteger(payload.taille_pop) ||
      payload.taille_pop < 10 ||
      !Number.isInteger(payload.generations) ||
      payload.generations < 1 ||
      !Number.isFinite(payload.p_mutation) ||
      payload.p_mutation <= 0 ||
      payload.p_mutation > 1 ||
      (payload.graine !== null &&
        (!Number.isInteger(payload.graine) || payload.graine < 0))
    ) {
      notifier('Vérifiez les paramètres de l’algorithme génétique.', 'error')
      navigate('/profil')
      return
    }

    setChargement(true)
    try {
      const c = await calculerCible(payload.profil)
      setCible(c)
      const res = await optimiser(payload)
      setResultat(res)
      if (res.penalite > 0) {
        notifier(
          `Menu optimisé (${res.cout.toFixed(2)} TND) avec une pénalité de ${res.penalite.toFixed(2)} : certaines contraintes ne sont pas satisfaites.`,
          'warning',
        )
      } else {
        notifier(`Menu optimisé à ${res.cout.toFixed(2)} TND par jour.`, 'success')
      }
      navigate('/resultats')
    } catch (e) {
      notifier(`Optimisation impossible : ${e.message}`, 'error')
    } finally {
      setChargement(false)
    }
  }

  const basculerAliment = (index) => {
    setAliments((liste) =>
      liste.map((a, i) => (i === index ? { ...a, actif: !a.actif } : a)),
    )
  }

  const toutSelectionner = (actif) => {
    setAliments((liste) => liste.map((a) => ({ ...a, actif })))
  }

  const nbActifs = aliments.filter((a) => a.actif).length

  const pageProfil = (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2.5, md: 3.5 } }}>
      <ProfilForm
        profil={profil}
        onChange={setProfil}
        options={options}
        cible={cible}
        onCalculer={calculer}
      />
      <ParametresAG params={params} onChange={setParams} />
    </Box>
  )

  const pageAliments = (
    <AlimentTable
      aliments={aliments}
      onToggle={basculerAliment}
      onToggleAll={toutSelectionner}
      chargement={chargementAliments}
      erreurChargement={erreurChargement}
      onReessayer={chargerDonnees}
    />
  )

  const pageResultats = (
    <Resultats
      resultat={resultat}
      cible={cible}
      chargement={chargement}
      onOptimiser={lancerOptimisation}
      onOuvrirAliments={() => navigate('/aliments')}
    />
  )

  return (
    <>
      <AppShell
        onOptimiser={lancerOptimisation}
        chargement={chargement}
        nbActifs={nbActifs}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Navigate to="/profil" replace />} />
              <Route path="/profil" element={pageProfil} />
              <Route path="/aliments" element={pageAliments} />
              <Route path="/resultats" element={pageResultats} />
              <Route path="*" element={<Navigate to="/profil" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </AppShell>

      <Snackbar
        open={toast.open}
        autoHideDuration={toast.severity === 'error' ? 7000 : 4500}
        onClose={fermerToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          // Garde le toast au-dessus du FAB : sur xs au-dessus du FAB (86+56) et de la
          // BottomNav, sur sm→md au-dessus du FAB étendu (28+56), sur lg à 24px du bord.
          bottom: {
            xs: 'calc(148px + env(safe-area-inset-bottom)) !important',
            sm: 'calc(96px + env(safe-area-inset-bottom)) !important',
            lg: '24px !important',
          },
          zIndex: (theme) => theme.zIndex.snackbar + 2,
        }}
      >
        <Alert
          onClose={fermerToast}
          severity={toast.severity}
          variant="filled"
          role="status"
          sx={{
            width: '100%',
            maxWidth: 560,
            alignItems: 'center',
            boxShadow: 'var(--md-shadow-hover)',
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  )
}
