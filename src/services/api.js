const API_URL = import.meta.env.VITE_API_URL

export async function apiFetch(endpoint, options = {}) {
  // 1. Récupérer le token JWT stocké localement
  const token = localStorage.getItem('token')

  // 2. Préparer les en-têtes
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // 3. Ajouter le token s'il existe
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  // 4. Lancer la requête
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  // 5. Cas particulier : 204 No Content (pas de corps à lire)
  if (response.status === 204) {
    return null
  }

  // 6. Lire la réponse JSON
  const data = await response.json()

  // 7. Gérer les erreurs de l'API
  if (!response.ok) {
    const error = new Error(data.message || 'Erreur serveur')
    error.status = response.status
    error.errors = data.errors || null
    throw error
  }

  return data
}