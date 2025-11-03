import { atom, useAtom } from 'jotai';

const initialToken = localStorage.getItem('pc_token') || '';
let parsedUser = null;
try { parsedUser = JSON.parse(localStorage.getItem('pc_user') || 'null'); } catch { parsedUser = null; }
const tokenAtom = atom(initialToken);
const userAtom = atom(parsedUser);

export function useAuth() {
  const [token, setToken] = useAtom(tokenAtom);
  const [user, setUser] = useAtom(userAtom);

  function saveAuth(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    if (nextToken) localStorage.setItem('pc_token', nextToken); else localStorage.removeItem('pc_token');
    if (nextUser) localStorage.setItem('pc_user', JSON.stringify(nextUser)); else localStorage.removeItem('pc_user');
  }

  function logout() { saveAuth('', null); }

  return { token, user, saveAuth, logout };
}


