// Sem VITE_FORM_ENDPOINT o site roda em modo demonstração: nada sai do navegador.
export const isDemoMode = () => !import.meta.env.VITE_FORM_ENDPOINT;

export async function submitVolunteer(volunteer) {
  if (isDemoMode()) return;

  const response = await fetch(import.meta.env.VITE_FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(volunteer),
  });

  if (!response.ok) {
    throw new Error(`Falha ao enviar inscrição: HTTP ${response.status}`);
  }
}
