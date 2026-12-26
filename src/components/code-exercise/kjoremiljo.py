# Python-delen av kjøremiljøet for kodeoppgaver. Lastes inn i Pyodide i en egen iframe for hver kjøring.
# Forventer at `_konfig_json` er satt i navnerommet før denne filen kjøres. Det er JSON med filer, inndata og nettsvar.

import builtins as _b
import json as _json
import os as _os
import sys as _sys
import traceback as _tb
import types as _types

_konfig = _json.loads(_konfig_json)

# Moduler som gir tilgang til nettleseren eller til å installere pakker. Det er et ekstra lag: iframen har
# uansett ingen tilgang til Teorem, og nettverk er begrenset av CSP.
_blokkert = ("js", "pyodide", "pyodide_js", "_pyodide", "pyodide_http", "micropip", "ctypes")
_innebygd_import = _b.__import__


def _sikker_import(navn, *args, **kwargs):
    if navn.split(".")[0] in _blokkert:
        raise ImportError("Modulen " + navn + " kan ikke brukes i denne oppgaven.")
    return _innebygd_import(navn, *args, **kwargs)


_b.__import__ = _sikker_import


# input(): verdiene fra oppgaven brukes i rekkefølge. Ledeteksten og verdien skrives ut, som i en terminal.
_inn_kø = []


def _nullstill_inndata():
    _inn_kø[:] = list(_konfig["inndata"])


def _input(ledetekst=""):
    if not _inn_kø:
        raise EOFError("Programmet ba om mer input enn det oppgaven har forhåndsdefinert.")
    verdi = _inn_kø.pop(0)
    print(str(ledetekst) + str(verdi))
    return verdi


_b.input = _input


# Utskrift: Pyodide buffrer vanlig stdout, og en uendelig løkke kan da skrive ut uten at noe når kjøremiljøet.
# Derfor sendes hver linje direkte til JavaScript, som teller tegn og stopper kjøringen ved grensen.
# I Python-testene finnes ikke _skriv_js, og da beholdes vanlig stdout.
class _Utskriftsgrense(BaseException):
    # BaseException, så at `except Exception` i elevkoden ikke fanger den.
    pass


class _Utskrift:
    def __init__(self, skriv):
        self._skriv = skriv
        self._buffer = ""

    def _send(self, tekst):
        # JavaScript svarer False når grensen er nådd. Da stopper koden her, og ikke bare i forelderen.
        if self._skriv(tekst) is False:
            raise _Utskriftsgrense()

    def write(self, tekst):
        self._buffer += tekst
        while "\n" in self._buffer:
            linje, self._buffer = self._buffer.split("\n", 1)
            self._send(linje)
        if len(self._buffer) > 200:
            rest, self._buffer = self._buffer, ""
            self._send(rest)
        return len(tekst)

    def flush(self):
        if self._buffer:
            rest, self._buffer = self._buffer, ""
            self._send(rest)


if "_skriv_js" in globals():
    _sys.stdout = _Utskrift(_skriv_js)
    _sys.stderr = _Utskrift(_skriv_js)


# requests: ingen ekte nettverkstilgang. Bare adressene oppgaven har definert, gir svar.
class _RequestException(Exception):
    pass


class _ConnectionError(_RequestException):
    pass


class _HTTPError(_RequestException):
    pass


class _Respons:
    def __init__(self, url, status, tekst):
        self.url = url
        self.status_code = status
        self.text = tekst
        self.ok = status < 400

    def json(self):
        return _json.loads(self.text)

    def raise_for_status(self):
        if not self.ok:
            raise _HTTPError(str(self.status_code) + " Error for url: " + self.url)


def _get(url, *args, **kwargs):
    svar = _konfig["nettsvar"].get(url)
    if svar is None:
        raise _ConnectionError(
            "Nettverk er ikke tilgjengelig i denne oppgaven. Adressen " + str(url) + " er ikke forhåndsdefinert."
        )
    return _Respons(url, svar.get("status", 200), svar["tekst"])


# Feilklassene får samme navn som i requests, så feilmeldingen og forklaringene blir riktige.
_RequestException.__name__ = "RequestException"
_ConnectionError.__name__ = "ConnectionError"
_HTTPError.__name__ = "HTTPError"

_requests = _types.ModuleType("requests")
_requests_unntak = _types.ModuleType("requests.exceptions")
_requests_unntak.RequestException = _RequestException
_requests_unntak.ConnectionError = _ConnectionError
_requests_unntak.HTTPError = _HTTPError
_requests.exceptions = _requests_unntak
_requests.RequestException = _RequestException
_requests.ConnectionError = _ConnectionError
_requests.HTTPError = _HTTPError
_requests.Response = _Respons
_requests.get = _get
_sys.modules["requests"] = _requests
_sys.modules["requests.exceptions"] = _requests_unntak


# Virtuelle filer: oppgavens filer skrives til arbeidsmappen før hver kjøring og hver test.
def _tilbakestill_filer():
    filer = _konfig["filer"]
    for navn in _os.listdir("."):
        if navn not in filer and _os.path.isfile(navn):
            _os.remove(navn)
    for navn, innhold in filer.items():
        with open(navn, "w", encoding="utf-8") as fil:
            fil.write(innhold)


def _kort(tekst, grense=300):
    return tekst if len(tekst) <= grense else tekst[:grense] + "…"


def _linje(e):
    if isinstance(e, SyntaxError) and getattr(e, "filename", None) == "<elev>":
        return e.lineno
    linje = None
    for fs in _tb.extract_tb(e.__traceback__):
        if fs.filename == "<elev>":
            linje = fs.lineno
    return linje


def _feil(e):
    melding = e.msg if isinstance(e, SyntaxError) and e.msg else str(e)
    return {"type": type(e).__name__, "melding": _kort(melding), "linje": _linje(e)}


# Kjører studentens fil én gang, slik den vises. Utskrift går til kjøremiljøet.
def _kjor_visning(kode):
    _tilbakestill_filer()
    _nullstill_inndata()
    ns = {"__name__": "__main__"}
    try:
        exec(compile(kode, "<elev>", "exec"), ns)
        return None
    except _Utskriftsgrense:
        return "grense"
    except BaseException as e:
        return _feil(e)


# Kjører ett testkall i et nytt navnerom, med nye filer og nye inndata. Da kan ikke en test påvirke en annen.
def _kjor_test(kode, kall, forventet):
    _tilbakestill_filer()
    _nullstill_inndata()
    try:
        forventet_verdi = eval(forventet)
        forventet_tekst = _kort(repr(forventet_verdi))
    except BaseException as e:
        return {"feil": _feil(e), "fikk": None, "forventet": None, "ok": False}
    ns = {"__name__": "__elev__"}
    try:
        exec(compile(kode, "<elev>", "exec"), ns)
        fikk = eval(kall, ns)
    except BaseException as e:
        return {"feil": _feil(e), "fikk": None, "forventet": forventet_tekst, "ok": False}
    try:
        ok = bool(fikk == forventet_verdi)
        fikk_tekst = _kort(repr(fikk))
    except BaseException as e:
        return {"feil": _feil(e), "fikk": None, "forventet": forventet_tekst, "ok": False}
    return {"feil": None, "fikk": fikk_tekst, "forventet": forventet_tekst, "ok": ok}
