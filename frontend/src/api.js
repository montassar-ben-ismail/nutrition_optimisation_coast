async function requete(url, options) {
  const reponse = await fetch(url, options)
  const data = await reponse.json().catch(() => null)
  if (!reponse.ok) {
    throw new Error(data?.detail || `Erreur HTTP ${reponse.status}`)
  }
  return data
}

export const getAliments = () => requete('/api/aliments')

export const getOptions = () => requete('/api/options')

export const calculerCible = (profil) =>
  requete('/api/cible', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profil),
  })

export const optimiser = (payload) =>
  requete('/api/optimiser', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })