/* awadhiya.online — Live Supabase REST + Magic Link Email Auth Client (Zero-SMTP Free) */
(function () {
  const SUPA_URL = 'https://uwdfroigkydasuixhykb.supabase.co';
  const SUPA_KEY = 'sb_publishable_ghMYsu88xdT2DcUus--CNw_A3VPpGjF';

  const HEADERS = {
    apikey: SUPA_KEY,
    Authorization: 'Bearer ' + SUPA_KEY,
    'Content-Type': 'application/json',
    Prefer: 'return=representation'
  };

  async function req(path, opts = {}) {
    const res = await fetch(SUPA_URL + '/rest/v1/' + path, {
      ...opts,
      headers: { ...HEADERS, ...(opts.headers || {}) }
    });
    if (!res.ok) throw new Error('Supabase ' + res.status);
    const txt = await res.text();
    return txt ? JSON.parse(txt) : [];
  }

  async function authReq(path, body, method = 'POST', extraHeaders = {}) {
    const opts = {
      method,
      headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json', ...extraHeaders }
    };
    if (body && method !== 'GET') opts.body = JSON.stringify(body);
    const res = await fetch(SUPA_URL + '/auth/v1/' + path, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.msg || data.error_description || data.message || ('Auth Error ' + res.status));
    return data;
  }

  window.awDB = {
    online: true,

    // Real Email Magic Link (1-Click Verification — works on Supabase Free Tier with zero SMTP)
    async sendMagicLink(email, meta, redirectTo) {
      const target = redirectTo ? ('?redirect_to=' + encodeURIComponent(redirectTo)) : '';
      return authReq('otp' + target, {
        email: email.trim(),
        create_user: true,
        data: meta || {}
      });
    },
    async getAuthUser(accessToken) {
      return authReq('user', null, 'GET', { Authorization: 'Bearer ' + accessToken });
    },

    // Members & Auto Map Check-in
    async getMembers() {
      return req('members?select=*&order=created_at.desc&limit=500');
    },
    async addMember(name, district, role) {
      return req('members', {
        method: 'POST',
        body: JSON.stringify({ name, district, role: role || 'පාඨකයා' })
      });
    },

    // Public & Private Chat Rooms
    async getMessages(room) {
      return req('messages?room=eq.' + encodeURIComponent(room) + '&select=*&order=created_at.asc&limit=200');
    },
    async sendMessage(room, author, district, body) {
      return req('messages', {
        method: 'POST',
        body: JSON.stringify({ room, author, district: district || 'ශ්‍රී ලංකාව', body })
      });
    },

    // Comments & Suggestions
    async getFeedback() {
      return req('feedback?select=*&order=votes.desc,created_at.desc&limit=100');
    },
    async addFeedback(type, author, district, body) {
      return req('feedback', {
        method: 'POST',
        body: JSON.stringify({ type, author, district: district || 'ශ්‍රී ලංකාව', body, votes: 1 })
      });
    },
    async upvoteFeedback(id, votes) {
      return req('feedback?id=eq.' + encodeURIComponent(id), {
        method: 'PATCH',
        body: JSON.stringify({ votes })
      });
    },

    // Events Calendar
    async getEvents() {
      return req('events?select=*&order=event_date.asc&limit=100');
    },
    async addEvent(title, event_date, category, location, description) {
      return req('events', {
        method: 'POST',
        body: JSON.stringify({ title, event_date, category, location, description })
      });
    }
  };
})();
