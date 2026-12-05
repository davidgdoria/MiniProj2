import API_URL from './config.js'

export const sponsorService = {
  async getSponsors(token, query = "") {
    const response = await fetch(`${API_URL}/sponsors${query}`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) {
      return await response.json();
    } else {
      throw Error(handleResponses(response.status));
    }
  },

  async getSponsor(token, id) {
    const response = await fetch(`${API_URL}/sponsors/${id}`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) {
      return await response.json();
    } else {
      throw Error(handleResponses(response.status));
    }
  },

  async addSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      return await response.json();
    } else {
      throw Error(handleResponses(response.status, await response.json().catch(() => null)));
    }
  },

  async editSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors/${payload._id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      return await response.json();
    } else {
      throw Error(handleResponses(response.status, await response.json().catch(() => null)));
    }
  },

  async removeSponsor(token, id) {
    const response = await fetch(`${API_URL}/sponsors/${id}`, {
      method: "DELETE",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) {
      return await response.json();
    } else {
      throw Error(handleResponses(response.status));
    }
  }
};

// Unlike the book's services, 403 and 406 are handled too; for 406 the API's validation messages are shown.
function handleResponses(code, body) {
  switch (code) {
    case 401:
      return "Não está autorizado a executar esta ação!";
    case 403:
      return "Esta ação está reservada a administradores!";
    case 404:
      return "Registo não encontrado!";
    case 406:
      return "Dados inválidos: " + (Array.isArray(body) ? body.map(e => e.param ? `${e.param} (${e.msg})` : e.msg).join(", ") : "verifique o formulário");
    default:
      return "Mensagem desconhecida";
  }
}

export default sponsorService;
